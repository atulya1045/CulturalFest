# PowerShell script to create 15 activities in PostgreSQL database

Write-Host "Creating 15 activities in the database..." -ForegroundColor Green

# Database connection parameters
$dbHost = "localhost"
$dbPort = "5432"
$dbName = "Activity"
$dbUsername = "postgres"
$dbPassword = "newpassword"

# Read the SQL file
$sqlContent = Get-Content -Path "create-15-activities.sql" -Raw

# Execute the SQL using psql
$env:PGPASSWORD = $dbPassword
$result = psql -h $dbHost -p $dbPort -U $dbUsername -d $dbName -c $sqlContent

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Successfully created 15 activities!" -ForegroundColor Green
    Write-Host $result
} else {
    Write-Host "❌ Error creating activities. Make sure PostgreSQL is running and the database exists." -ForegroundColor Red
    Write-Host $result
}

# Clear the password from environment
Remove-Item Env:PGPASSWORD
