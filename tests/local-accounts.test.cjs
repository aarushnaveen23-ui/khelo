const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { createLocalAccountStore } = require("../electron/local-accounts.cjs");

function makeStore(t) {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), "khelo-local-accounts-"));
  t.after(() => fs.rmSync(folder, { recursive: true, force: true }));
  const databasePath = path.join(folder, "accounts.json");
  return { store: createLocalAccountStore(databasePath), databasePath };
}

test("registers an account, stores a salted password hash, and signs in offline", (t) => {
  const { store, databasePath } = makeStore(t);
  const account = store.register("Knight_One", "OfflineChess2026!");
  assert.equal(account.username, "Knight_One");
  assert.ok(account.id);
  assert.deepEqual(store.signIn("knight_one", "OfflineChess2026!"), account);
  const saved = JSON.parse(fs.readFileSync(databasePath, "utf8"));
  assert.equal(saved.accounts.length, 1);
  assert.notEqual(saved.accounts[0].passwordHash, "OfflineChess2026!");
  assert.notEqual(saved.accounts[0].salt, "");
  assert.equal(Object.hasOwn(saved.accounts[0], "password"), false);
  assert.equal(JSON.stringify(saved).includes("OfflineChess2026!"), false);
});

test("rejects duplicate usernames without case sensitivity", (t) => {
  const { store } = makeStore(t);
  store.register("ChessFan", "OfflineChess2026!");
  assert.throws(() => store.register("chessfan", "AnotherPass2026!"), /already exists/);
});

test("validates usernames and password length", (t) => {
  const { store } = makeStore(t);
  assert.throws(() => store.register("ab", "OfflineChess2026!"), /Username must be/);
  assert.throws(() => store.register("player name", "OfflineChess2026!"), /Username must be/);
  assert.throws(() => store.register("PlayerOne", "short"), /Password must be/);
});

test("does not sign in with an incorrect password", (t) => {
  const { store } = makeStore(t);
  store.register("LocalPlayer", "OfflineChess2026!");
  assert.throws(() => store.signIn("LocalPlayer", "WrongPassword!"), /Incorrect username or password/);
  assert.throws(() => store.signIn("MissingPlayer", "OfflineChess2026!"), /Incorrect username or password/);
});

test("account data survives creating a new store instance", (t) => {
  const { store, databasePath } = makeStore(t);
  const account = store.register("ReturnPlayer", "OfflineChess2026!");
  const reopened = createLocalAccountStore(databasePath);
  assert.deepEqual(reopened.signIn("ReturnPlayer", "OfflineChess2026!"), account);
});
