@echo off
setlocal EnableExtensions
cd /d "%~dp0"
title KHELO - Repair Dependencies

echo.
echo  KHELO DEPENDENCY REPAIR
echo  ----------------------
echo.
echo This repair removes only the local chess.js package folder.
echo Your source files, player profiles, Supabase settings, and saved games are not deleted.
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo ERROR: Install Node.js 24 or newer, then reopen this window.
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
  pause
  exit /b 1
)

if not exist "package.json" (
  echo ERROR: package.json is missing.
  echo Run this file from the extracted KHELO project folder.
  pause
  exit /b 1
)

echo Node version:
node --version
echo.
echo Step 1 of 2: Removing the possibly incomplete chess.js installation...
if exist "node_modules\chess.js" rmdir /s /q "node_modules\chess.js"
if exist "node_modules\chess.js" (
  echo ERROR: Could not remove node_modules\chess.js.
  echo Close any running KHELO, Node.js, or editor process and try again.
  pause
  exit /b 1
)

echo.
echo Step 2 of 2: Reinstalling and checking KHELO...
echo Skipping the full npm cache scan. npm will check package integrity during installation.
call npm install --no-audit --no-fund --progress=false --foreground-scripts --loglevel=info --fetch-retries=3 --fetch-timeout=180000
if errorlevel 1 goto :failed

echo.
echo Checking that chess.js loads correctly...
node --input-type=module -e "import('chess.js').then(({ Chess }) => { const game = new Chess(); if (game.moves().length !== 20) throw new Error('Unexpected opening move count.'); console.log('chess.js OK: 20 legal opening moves.'); }).catch((error) => { console.error(error); process.exitCode = 1; })"
if errorlevel 1 goto :failed

echo.
echo Running the KHELO syntax, chess and build checks...
call npm run verify
if errorlevel 1 goto :failed

echo.
echo SUCCESS! KHELO dependencies are repaired and the project checks passed.
echo You can now run BUILD_KHELO_EXE.bat.
pause
exit /b 0

:failed
echo.
echo REPAIR FAILED. Read the first npm or Node.js error above.
echo Check your internet connection and close apps that may lock node_modules.
pause
exit /b 1
