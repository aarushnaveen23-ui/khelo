@echo off
setlocal EnableExtensions
cd /d "%~dp0"
title KHELO - Build Windows EXE
echo.
echo  KHELO WINDOWS INSTALLER BUILDER
echo  --------------------------------
where node >nul 2>nul
if errorlevel 1 (
  echo ERROR: Node.js 24 or newer is required to build KHELO.
  start "" "https://nodejs.org/en/download"
  pause
  exit /b 1
)
set "NODE_MAJOR="
for /f %%v in ('node -p "Number(process.versions.node.split('.')[0])"') do set "NODE_MAJOR=%%v"
if not defined NODE_MAJOR (
  echo ERROR: Could not read the Node.js version.
  pause
  exit /b 1
)
if %NODE_MAJOR% LSS 24 (
  echo ERROR: Please install Node.js 24 or newer.
  node --version
  start "" "https://nodejs.org/en/download"
  pause
  exit /b 1
)
if not exist "package.json" (
  echo ERROR: package.json is missing. Run this file from the extracted KHELO folder.
  pause
  exit /b 1
)
echo Node version:
node --version
echo.
if not exist "node_modules\electron\dist\electron.exe" (
  echo Project packages are not installed. Running INSTALL_DEPENDENCIES.bat...
  call "INSTALL_DEPENDENCIES.bat"
  if errorlevel 1 goto :failed
)
echo.
echo Checking the local chess dependency...
node --input-type=module -e "import('chess.js').then(({ Chess }) => { const game = new Chess(); if (game.moves().length !== 20) throw new Error('Unexpected opening move count.'); console.log('chess.js OK: 20 legal opening moves.'); }).catch((error) => { console.error(error); process.exitCode = 1; })"
if errorlevel 1 goto :failed
echo.
echo Running KHELO verification...
call npm run verify
if errorlevel 1 goto :failed
echo.
echo Building the Windows installer...
call npm run dist:win
if errorlevel 1 goto :failed
echo.
echo SUCCESS! Your KHELO installer is inside the release folder.
if exist "release" start "" explorer.exe "%CD%\release"
pause
exit /b 0
:failed
echo.
echo BUILD FAILED. Read the error above; no error was hidden.
pause
exit /b 1
