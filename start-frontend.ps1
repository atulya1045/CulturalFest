Write-Host "========================================" -ForegroundColor Green
Write-Host "   Starting Frontend Server" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

Write-Host "Changing to frontend directory..." -ForegroundColor Yellow
Set-Location "D:\Events\activity-frontend2"

Write-Host "Starting Angular development server..." -ForegroundColor Yellow
Write-Host "Frontend will run in this terminal. Press Ctrl+C to stop it." -ForegroundColor Cyan
Write-Host ""

npm start
