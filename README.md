# KHELO — Offline Chess Training Desktop

KHELO is a Windows desktop chess-learning app that runs locally on your PC. It includes a built-in chess opponent, beginner lessons, adaptive practice levels, hints, move history, match reviews and separate local player accounts.

## Features

- Local username + password accounts. No email, API key, cloud login, OTP or remote authentication server.
- Passwords stored as random-salt scrypt hashes; plain-text passwords are not saved.
- Separate local player profiles and progress.
- Beginner, casual and experienced starting profiles.
- Six starter lessons for first-time chess players.
- Legal chess rules through chess.js, including castling, en passant, promotion, check, checkmate and draw handling.
- KHELO Brain: local evaluation, opening book, move ordering, negamax search, alpha-beta pruning, quiescence search and a transposition table.
- Six opponent levels, hints, take-back, board flip, move history and match-review tips.
- Optional UCI chess engine executable selected from your own computer.
- Electron desktop shell, context isolation and a restricted preload bridge.

## Project map

- index.html — Vite app entry point.
- src/main.js — user interface, chess match flow, lessons and local profile handling.
- src/brain/ — KHELO's modular chess brain.
- src/chess-ai.js — compatibility entry point used by the UI.
- electron/ — desktop main process, preload bridge and local account storage.
- tests/ — chess brain and account-storage tests.
- docs/ — architecture, offline mode, build instructions and troubleshooting.
- package.json — exact direct dependency versions and project commands.
- package-lock.json — generated dependency tree, maintained by GitHub Actions.

## Offline use and first-time setup

After KHELO and its dependencies are installed, account creation, sign-in, lessons, chess games, saved progress and the built-in opponent work without an internet connection.

The first source setup or EXE build needs Node.js and npm packages. npm downloads the open-source build/runtime packages once. A packaged KHELO installer already contains the app runtime and chess dependency, so playing the installed app does not need npm or internet access.

## Run from source

1. Extract the repository to a normal folder on your PC.
2. Run INSTALL_KHELO.bat to install the project packages.
3. Run RUN_KHELO.bat to open the desktop app.
4. Choose **Create account**. Use a username of 3–20 letters, numbers, underscores or hyphens and a password of 8–128 characters.

PowerShell alternative:

    npm install
    npm run verify
    npm start

## Build the Windows installer

Run BUILD_KHELO_EXE.bat, or:

    npm install
    npm run verify
    npm run dist:win

The installer is written to release/ and creates Start Menu and Desktop shortcuts. No Supabase secrets, environment variables or API keys are required.

## Inspect the built-in brain

    npm run brain:info

Read docs/chess-brain.md for its modules and search strategy.

## Download a GitHub Actions build

1. Open the repository Actions tab.
2. Choose **Build KHELO for Windows**.
3. Select **Run workflow** and wait for the workflow to finish.
4. Download the KHELO-Windows-Installer artifact from that run.

The verification workflow checks source syntax, account tests, chess rules, brain tests and the Vite production build.

## Local data and privacy

- Local account records are saved under Electron's app.getPath("userData") directory in accounts.json.
- The account database stores usernames, random salts and password hashes, not plain-text passwords.
- Chess profiles and match progress are saved in local app storage and separated by local account ID.
- Accounts and progress do not sync between computers. Close KHELO before backing up its local user-data folder.
- A forgotten local password cannot be recovered by email because KHELO has no email or cloud service. Keep it safe.

## Documentation

- Documentation index: docs/README.md
- Chess brain and search engine: docs/chess-brain.md
- Project architecture: docs/architecture.md
- Offline accounts and saved data: docs/offline-accounts.md
- Install and build for Windows: docs/setup-build.md
- Troubleshooting: docs/troubleshooting.md
- Packages and dependencies: packages/README.md

## Repair a broken chess dependency

Close KHELO and run REPAIR_KHELO_DEPENDENCIES.bat. It removes only the installed chess.js package folder, reinstalls dependencies and runs project checks. It does not delete source files or the local account database.

## Optional external chess engine

Open **Settings → Chess Engine → My own UCI chess engine → Browse** in the desktop app and select a UCI-compatible engine executable already on your computer. If no external engine is selected, the built-in KHELO Brain is used. The external engine is optional and does not need an online service.
