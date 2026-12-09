# KHELO — Offline Chess Training Desktop

KHELO is a Windows desktop chess-learning app that runs locally on your PC. It includes a built-in chess opponent, beginner lessons, adaptive practice levels, hints, move history, match reviews and separate local player accounts.

## Offline features

- Local username + password accounts. No email, Supabase, API key, cloud login, OTP or remote server.
- Passwords are stored as salted scrypt hashes in the local account database. Plain-text passwords are not saved.
- Separate player profiles and progress on this computer.
- Beginner, casual and experienced starting profiles.
- Six starter lessons for first-time chess players.
- Legal chess rules through chess.js, including castling, en passant, promotion, check, checkmate and draw handling.
- Built-in minimax chess opponent with six training levels.
- Adaptive training rating, hints, take-back, board flip, move history and match-review tips.
- Optional UCI chess engine executable selected from your own computer.
- Electron desktop shell with context isolation and a restricted preload bridge.
- GitHub Actions verification and Windows installer builds without cloud credentials.

## Important: offline use versus first-time setup

After KHELO and its dependencies are installed, account creation, sign-in, lessons, chess games, saved progress and the built-in opponent work without an internet connection.

The first source setup or installer build needs Node.js and npm packages. npm downloads the required open-source build/runtime packages once. A packaged KHELO installer already contains the app runtime and chess dependency, so playing the installed app does not need npm or internet access.

## Requirements

- Windows 10 or Windows 11 for the Windows installer.
- Node.js 24 or newer only when running/building from source.

## Run from source

1. Extract the repository to a normal folder on your PC.
2. Run INSTALL_KHELO.bat. It checks Node.js and installs the project packages.
3. Run RUN_KHELO.bat to open the desktop app.
4. Choose Create account. Use a username of 3–20 letters, numbers, underscores or hyphens and a password of 8–128 characters.

Or use PowerShell in the project folder:

    npm install
    npm run verify
    npm start

The app opens in its own Electron window, not as a public website. Use the installed desktop app for local account storage.

## Build the Windows installer

Run BUILD_KHELO_EXE.bat, or run:

    npm install
    npm run verify
    npm run dist:win

The Windows installer is written to the release folder. It creates Start Menu and Desktop shortcuts. No Supabase secrets, environment variables or API keys are needed.

## Download a GitHub Actions build

1. Open the repository Actions tab.
2. Choose Build KHELO for Windows.
3. Select Run workflow and wait for the workflow to finish.
4. Download the KHELO-Windows-Installer artifact from that run.

The verification workflow checks JavaScript syntax, local-account tests, chess rules and the Vite production build.

## Local data and privacy

- Account records are saved under Electron's local user-data folder in accounts.json. On Windows this is inside your Windows user profile's AppData area.
- The account database contains usernames, random salts and password hashes; it does not contain plain-text passwords.
- Chess profiles and match progress are stored locally by the desktop app.
- Accounts and progress do not sync between computers. To move them, close KHELO and back up the app's local user-data folder. Keep that backup private.
- Forgetting a local account password cannot be recovered by email because KHELO has no email or cloud service. Keep your password safe.

## Repair a broken chess dependency

If the chess.js folder is incomplete, close KHELO and run REPAIR_KHELO_DEPENDENCIES.bat. It removes only the installed chess.js package folder, reinstalls dependencies and runs the project checks. It does not delete the source files or local account database.

## Choose your own chess engine

Open Settings → Chess Engine → My own UCI chess engine → Browse in the desktop app and select a UCI-compatible engine executable already on your computer. KHELO starts that local process and requests a move using the UCI protocol. If no external engine is selected, the built-in practice AI is used. An external engine is optional and does not require an online service.
