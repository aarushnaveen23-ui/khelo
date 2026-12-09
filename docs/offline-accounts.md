# Offline accounts and data

## Local account creation

KHELO accounts are created on the computer where the app is installed. A username must be 3–20 characters, start with a letter or number, and contain only letters, numbers, underscores or hyphens. A password must be 8–128 characters.

## Password storage

The main process generates an independent random salt for each account and derives a 64-byte password hash with Node.js crypto.scryptSync. It never writes the original password to the account file. Sign-in derives the hash again and compares the bytes with a timing-safe comparison.

## Where account data lives

The Electron main process uses app.getPath("userData") and stores the account database as accounts.json. On Windows this location is inside the current Windows user's AppData profile.

Player profiles and match statistics are saved in the app's local Chromium storage. Profile keys are namespaced by the local account ID so two local accounts do not share the same profile.

## Offline and sync behaviour

After installation, local sign-in, player profiles, lessons, the built-in brain and chess games do not need a network connection. Accounts are not linked to email and are not synchronised to another computer.

A backup must be made while KHELO is closed. Keep the backup private because it contains the local account database and player data.

## Password recovery

There is no email reset, server reset or cloud administrator because there is no cloud account service. A forgotten password cannot be recovered through KHELO. Choose a password that can be remembered and keep it private.
