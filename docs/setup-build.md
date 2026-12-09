# Install and build KHELO on Windows

## Requirements

- Windows 10 or 11.
- Node.js 24 or newer when building from source.
- Internet access for the first npm dependency installation and for downloading updates to build tools.
- No API key, Supabase project, email account or cloud login is needed.

## First-time source setup

1. Download the repository as a ZIP and extract it to a normal folder.
2. Double-click INSTALL_KHELO.bat.
3. Allow npm to install the project's packages.
4. Double-click RUN_KHELO.bat to open the Electron desktop app.
5. Use Create account to make your local KHELO username and password.

## PowerShell commands

Run these from the folder containing package.json:

    npm install
    npm run verify
    npm start

## Build a Windows installer

Double-click BUILD_KHELO_EXE.bat or run:

    npm run verify
    npm run dist:win

The generated NSIS installer is in the release/ folder.

## Build from GitHub Actions

1. Open the repository Actions tab.
2. Select Build KHELO for Windows.
3. Choose Run workflow.
4. Download the KHELO-Windows-Installer artifact after the workflow succeeds.

## Offline reminder

The development dependencies are downloaded during the one-time setup. Once KHELO is installed, normal login, training, playing and local saving work offline.
