@echo off
cd /d "%~dp0"
echo.
echo  atcAInfo local dev server
echo  Folder: %cd%
echo.

if not exist "package.json" (
  echo ERROR: package.json not found.
  echo Run this file from: atcainfo-main
  echo Do NOT use the old "web" folder - it was removed.
  pause
  exit /b 1
)

echo Installing dependencies...
call npm install
if errorlevel 1 (
  echo npm install failed.
  pause
  exit /b 1
)

echo Clearing Next.js cache (fixes 500 / ENOENT errors)...
call npm run clean

echo.
echo Starting server at http://localhost:3000
echo.
echo NOTE: First page load can take 30-60 seconds on OneDrive.
echo       Wait until "Compiled" appears, then open the browser.
echo.
echo For fastest preview: npm run preview:build
echo.
call npm run dev:webpack

pause
