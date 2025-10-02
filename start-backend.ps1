Write-Host "========================================" -ForegroundColor Green
Write-Host "   Starting Backend Server" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

Write-Host "Changing to backend directory..." -ForegroundColor Yellow
Set-Location "D:\Events\event"

Write-Host "Starting Spring Boot application..." -ForegroundColor Yellow
Write-Host "Backend will run in this terminal. Press Ctrl+C to stop it." -ForegroundColor Cyan
Write-Host ""

mvn spring-boot:run
