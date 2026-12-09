# KHELO troubleshooting

## KHELO says local accounts are available only in the desktop app

Start the app using RUN_KHELO.bat or the installed Windows shortcut. Local account storage is provided by Electron's restricted preload bridge and is not available in a plain static browser tab.

## Cannot find module chess.js

Close KHELO and run REPAIR_KHELO_DEPENDENCIES.bat. It reinstalls npm dependencies and verifies that the chess library can be imported. Do not manually create files inside node_modules/chess.js.

## npm install appears stuck

The first installation downloads Electron and its packaging dependencies. Keep the console open and read the npm output. If it reports ETIMEDOUT, ECONNRESET or EAI_AGAIN, check the internet connection, DNS, firewall or proxy and run INSTALL_DEPENDENCIES.bat again.

## Build fails before creating the EXE

Run npm run verify first. Fix the first reported syntax, test or Vite build error before running npm run dist:win.

## Account username already exists

Usernames are unique on the current PC, ignoring letter case. Use the existing account's Sign in option or create a different username.

## Forgot local password

KHELO has no email recovery or cloud account. The local password cannot be reset by a remote service. Keep your password safe before creating an account.

## Progress is missing

Make sure you signed in to the same local KHELO account and are using the same Windows user profile. Local accounts and profiles do not sync between computers.
