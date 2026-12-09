@echo off
setlocal
cd /d "%~dp0"
title KHELO - First Time Setup
echo.
echo  KHELO - FIRST TIME SETUP
echo  ========================
echo.
where node >nul 2>nul
if errorlevel 1 (
  call "INSTALL_NODEJS.bat"
  echo Reopen this window after Node.js installs, then run INSTALL_KHELO.bat again.
  exit /b 1
)
call "INSTALL_DEPENDENCIES.bat"
if errorlevel 1 exit /b 1
echo.
echo KHELO is ready for local use.
echo Run RUN_KHELO.bat to open the offline desktop app.
echo Run BUILD_KHELO_EXE.bat to create a Windows installer.
echo No email, API key or cloud account setup is needed.
pause
