const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

const DATABASE_VERSION = 1;
const PASSWORD_BYTES = 64;
const USERNAME_PATTERN = /^[A-Za-z0-9][A-Za-z0-9_-]{2,19}$/;
const PASSWORD_MIN_LENGTH = 8;
const PASSWORD_MAX_LENGTH = 128;

function normalizeUsername(value) {
  if (typeof value !== "string") {
    throw new Error("Enter a username using 3–20 letters, numbers, underscores or hyphens.");
  }
  const username = value.trim();
  if (!USERNAME_PATTERN.test(username)) {
    throw new Error("Username must be 3–20 characters and use only letters, numbers, underscores or hyphens. It must start with a letter or number.");
  }
  return { username, normalizedUsername: username.toLowerCase() };
}

function validatePassword(password) {
  if (typeof password !== "string" || password.length < PASSWORD_MIN_LENGTH || password.length > PASSWORD_MAX_LENGTH) {
    throw new Error("Password must be between 8 and 128 characters.");
  }
}

function publicAccount(account) {
  return { id: account.id, username: account.username };
}

function createLocalAccountStore(filePath) {
  if (typeof filePath !== "string" || !filePath.trim()) {
    throw new TypeError("A local account database path is required.");
  }
  const databasePath = path.resolve(filePath);

  function readDatabase() {
    if (!fs.existsSync(databasePath)) return { version: DATABASE_VERSION, accounts: [] };
    let parsed;
    try {
      parsed = JSON.parse(fs.readFileSync(databasePath, "utf8"));
    } catch {
      throw new Error("KHELO could not read its local account file. The file was left untouched; do not delete it.");
    }
    if (!parsed || parsed.version !== DATABASE_VERSION || !Array.isArray(parsed.accounts)) {
      throw new Error("KHELO's local account file has an unsupported format. The file was left untouched.");
    }
    return parsed;
  }

  function writeDatabase(database) {
    fs.mkdirSync(path.dirname(databasePath), { recursive: true });
    const temporaryPath = databasePath + "." + process.pid + "." + crypto.randomBytes(6).toString("hex") + ".tmp";
    try {
      fs.writeFileSync(temporaryPath, JSON.stringify(database, null, 2), {
        encoding: "utf8",
        mode: 0o600,
        flag: "wx"
      });
      fs.renameSync(temporaryPath, databasePath);
    } catch (error) {
      try { if (fs.existsSync(temporaryPath)) fs.unlinkSync(temporaryPath); } catch {}
      throw new Error("Could not save the local KHELO account file: " + error.message);
    }
  }

  function register(usernameInput, password) {
    const clean = normalizeUsername(usernameInput);
    validatePassword(password);
    const database = readDatabase();
    if (database.accounts.some((account) => account.normalizedUsername === clean.normalizedUsername)) {
      throw new Error("That username already exists on this PC. Choose another username or sign in.");
    }

    const salt = crypto.randomBytes(16).toString("hex");
    const passwordHash = crypto.scryptSync(password, salt, PASSWORD_BYTES).toString("hex");
    const account = {
      id: crypto.randomUUID(),
      username: clean.username,
      normalizedUsername: clean.normalizedUsername,
      salt,
      passwordHash,
      createdAt: new Date().toISOString()
    };
    database.accounts.push(account);
    writeDatabase(database);
    return publicAccount(account);
  }

  function signIn(usernameInput, password) {
    const clean = normalizeUsername(usernameInput);
    if (typeof password !== "string" || password.length < 1 || password.length > PASSWORD_MAX_LENGTH) {
      throw new Error("Incorrect username or password.");
    }
    const database = readDatabase();
    const account = database.accounts.find((item) => item.normalizedUsername === clean.normalizedUsername);
    if (!account || typeof account.salt !== "string" || typeof account.passwordHash !== "string") {
      throw new Error("Incorrect username or password.");
    }

    const expected = Buffer.from(account.passwordHash, "hex");
    const actual = crypto.scryptSync(password, account.salt, PASSWORD_BYTES);
    if (expected.length !== PASSWORD_BYTES || !crypto.timingSafeEqual(expected, actual)) {
      throw new Error("Incorrect username or password.");
    }
    return publicAccount(account);
  }

  return Object.freeze({ register, signIn });
}

module.exports = { createLocalAccountStore };
