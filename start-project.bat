@echo off
echo ========================================
echo    Activity Management System Startup
echo ========================================
echo.

echo Starting Backend Server in current terminal...
cd /d D:\Events\event
echo Backend will start here. Press Ctrl+C to stop it.
echo.
mvn spring-boot:run
