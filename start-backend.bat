@echo off
echo Starting Spring Boot Backend Server...
echo.

cd /d D:\Events\event

echo Checking if Java is installed...
java -version
if %errorlevel% neq 0 (
    echo Java is not installed or not in PATH
    pause
    exit /b 1
)

echo.
echo Starting Maven Spring Boot application...
echo This will keep the server running...
echo Press Ctrl+C to stop the server
echo.

mvn spring-boot:run

pause
