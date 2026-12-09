# KHELO local data

KHELO is designed to run without a network connection after installation.

## Account file

The Electron main process stores accounts in accounts.json under app.getPath("userData"). Each record contains:
- A random account ID.
- A username and its lower-case lookup form.
- A random 16-byte salt.
- A 64-byte password hash produced with Node.js scrypt.
- The local account creation timestamp.

The original password is never written to disk. Password comparisons use a timing-safe byte comparison.

## Player progress

Player profiles and chess progress are stored by the desktop app in its local Chromium storage. Each profile key is namespaced by the local account ID so that different accounts on the same Windows user account have separate progress.

## Network use

The desktop app does not call a web API or remote authentication service. npm is used only when preparing the project from source or rebuilding the installer. A packaged installer includes the app and the required runtime dependencies.

Accounts are local to one PC and are not cloud-synchronised.
