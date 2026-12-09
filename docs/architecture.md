# KHELO architecture

## Desktop process

Electron starts electron/main.cjs. The main process creates the application window and owns operating-system capabilities such as the file chooser and local account database.

## Renderer

The root index.html is the Vite entry point. It loads src/main.js, which controls the interface, chess match, lessons, player profiles and settings. src/style.css contains the visual design.

The renderer uses chess.js for legal rules and imports the KHELO Brain through src/chess-ai.js.

## Secure bridge

electron/preload.cjs exposes a small frozen window.kheloDesktop API through Electron's contextBridge. The page does not receive Node.js access. The exposed actions are limited to app version, UCI engine selection/moves, local account registration and local account sign-in.

## Local account service

electron/local-accounts.cjs is a Node.js module used only by the Electron main process. It validates usernames and passwords, hashes passwords with scrypt, and writes account records in the app's user-data directory.

## Project flow

    index.html
      -> src/main.js
          -> src/chess-ai.js
              -> src/brain/*
          -> chess.js
      -> electron/preload.cjs
          -> electron/main.cjs
              -> electron/local-accounts.cjs

## Build flow

Vite compiles the renderer into dist/. Electron Builder packages dist/, the Electron main/preload files and the root package.json into the Windows installer.
