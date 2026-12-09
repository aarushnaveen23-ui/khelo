# KHELO packages

The root package.json is the source of truth for project scripts and direct dependency versions.

## Runtime dependency

- chess.js@1.4.0 — legal chess move generation, game-state validation and check/draw detection.

## Build and desktop development dependencies

- electron@45.5.0 — Windows desktop application runtime.
- electron-builder@26.18.1 — creates the Windows NSIS installer.
- vite@8.3.8 — bundles the root HTML entry point and renderer source.

## Built-in packages

KHELO Brain is written in project source under src/brain/. It uses Node/browser JavaScript only and does not require a remote model, API token, Python runtime or separate AI download.

Local account hashing uses Node.js node:crypto and local file I/O uses node:fs. These are not npm dependencies.

## Useful npm commands

    npm install
    npm ls --depth=0
    npm run brain:info
    npm test
    npm run verify
    npm run dist:win

## Lockfile

package-lock.json is generated from the exact dependency manifest by the GitHub Actions lockfile workflow. It records npm's resolved transitive dependency tree so future installs can be reproduced consistently.
