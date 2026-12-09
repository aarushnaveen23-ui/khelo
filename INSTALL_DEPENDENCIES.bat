@echo off
setlocal EnableExtensions
cd /d "%~dp0"
title KHELO - Install Dependencies
echo.
echo  KHELO DEPENDENCY INSTALLER
echo  -------------------------
echo.
where node >nul 2>nul
if errorlevel 1 (
  echo ERROR: Node.js is not installed or is missing from PATH.
  echo Install Node.js 24 or newer, reopen this window, and run this file again.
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
  echo ERROR: KHELO needs Node.js 24 or newer.
  node --version
  start "" "https://nodejs.org/en/download"
  pause
  exit /b 1
)
where npm >nul 2>nul
if errorlevel 1 (
  echo ERROR: npm was not found in PATH.
  pause
  exit /b 1
)
if not exist "package.json" (
  echo ERROR: package.json is missing. Extract the full KHELO project first.
  pause
  exit /b 1
)
echo Node version:
node --version
echo npm version:
call npm --version
echo.
echo This step downloads project packages for source use and EXE building.
echo The installed KHELO app itself does not need an internet connection.
echo.
echo Checking npm registry access for this one-time setup...
call npm ping --fetch-retries=0 --fetch-timeout=20000
if errorlevel 1 (
  echo.
  echo ERROR: npm could not reach https://registry.npmjs.org/
  echo Check internet, DNS, firewall, VPN or proxy, then try again.
  pause
  exit /b 1
)
echo.
echo Installing KHELO packages...
call npm install --no-audit --no-fund --progress=false --foreground-scripts --loglevel=info --fetch-retries=3 --fetch-timeout=180000
if errorlevel 1 goto :failed
echo.
echo Checking the chess.js package...
node --input-type=module -e "import('chess.js').then(({ Chess }) => { const game = new Chess(); if (game.moves().length !== 20) throw new Error('Unexpected opening move count.'); console.log('chess.js OK: 20 legal opening moves.'); }).catch((error) => { console.error(error); process.exitCode = 1; })"
if errorlevel 1 goto :failed
echo.
echo Dependencies installed successfully.
echo You can now disconnect from the internet and run RUN_KHELO.bat.
pause
exit /b 0
:failed
echo.
echo INSTALLATION FAILED. Read the first npm or Node.js error above.
echo This does not affect local accounts or saved chess progress.
pause
exit /b 1
