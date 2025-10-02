@echo off
echo Creating 15 activities using backend API...

REM Clear existing data
curl -X POST http://localhost:8081/api/test/clear-data

REM Wait a moment
timeout /t 2 /nobreak > nul

REM Create 15 activities using the new endpoint
curl -X POST http://localhost:8081/api/test/create-15-activities

echo.
echo Done! Check your frontend to see the 15 activities.
pause
