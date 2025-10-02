@echo off
echo ========================================
echo    Server Health Check
echo ========================================
echo.

echo Checking Backend Server (Port 8081)...
curl -s http://localhost:8081/api/test/db-connection > nul
if %errorlevel% equ 0 (
    echo ✅ Backend Server is RUNNING
) else (
    echo ❌ Backend Server is NOT RUNNING
    echo Starting backend server...
    start "Backend Server" cmd /k "cd /d D:\Events\event && mvn spring-boot:run"
)

echo.
echo Checking Frontend Server (Port 4200)...
curl -s http://localhost:4200 > nul
if %errorlevel% equ 0 (
    echo ✅ Frontend Server is RUNNING
) else (
    echo ❌ Frontend Server is NOT RUNNING
    echo Starting frontend server...
    start "Frontend Server" cmd /k "cd /d D:\Events\activity-frontend2 && npm start"
)

echo.
echo ========================================
echo Health Check Complete
echo ========================================
pause
