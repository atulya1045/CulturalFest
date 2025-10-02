Write-Host "========================================" -ForegroundColor Green
Write-Host "   Server Management" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

Write-Host "Checking server status..." -ForegroundColor Yellow

# Check if backend is running
$backendRunning = $false
try {
    $response = Invoke-WebRequest -Uri "http://localhost:8081/api/test/db-connection" -Method GET -TimeoutSec 5
    if ($response.StatusCode -eq 200) {
        $backendRunning = $true
        Write-Host "✅ Backend Server: RUNNING on port 8081" -ForegroundColor Green
    }
} catch {
    Write-Host "❌ Backend Server: NOT RUNNING" -ForegroundColor Red
}

# Check if frontend is running
$frontendRunning = $false
try {
    $response = Invoke-WebRequest -Uri "http://localhost:4200" -Method GET -TimeoutSec 5
    if ($response.StatusCode -eq 200) {
        $frontendRunning = $true
        Write-Host "✅ Frontend Server: RUNNING on port 4200" -ForegroundColor Green
    }
} catch {
    Write-Host "❌ Frontend Server: NOT RUNNING" -ForegroundColor Red
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "   Available Commands:" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

if (-not $backendRunning) {
    Write-Host "1. Start Backend:  .\start-backend.ps1" -ForegroundColor Cyan
} else {
    Write-Host "1. Backend is already running" -ForegroundColor Green
}

if (-not $frontendRunning) {
    Write-Host "2. Start Frontend: .\start-frontend.ps1" -ForegroundColor Cyan
} else {
    Write-Host "2. Frontend is already running" -ForegroundColor Green
}

Write-Host "3. Open Browser:  http://localhost:4200" -ForegroundColor Cyan
Write-Host "4. Check Status:  .\manage-servers.ps1" -ForegroundColor Cyan
Write-Host ""

if ($backendRunning -and $frontendRunning) {
    Write-Host "🎉 Both servers are running! Open http://localhost:4200" -ForegroundColor Green
} else {
    Write-Host "⚠️  Some servers are not running. Use the commands above to start them." -ForegroundColor Yellow
}
