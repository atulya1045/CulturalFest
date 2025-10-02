@echo off
echo Starting Angular Frontend...
echo.

cd /d D:\Events\activity-frontend2

echo Checking if Node.js is installed...
node --version
if %errorlevel% neq 0 (
    echo Node.js is not installed or not in PATH
    pause
    exit /b 1
)

echo.
echo Starting Angular development server...
echo This will keep the frontend running...
echo Press Ctrl+C to stop the server
echo.

npm start

pause
