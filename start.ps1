# LinkedIn Clone Startup Script
Write-Host "Starting LinkedIn Clone..." -ForegroundColor Green

# Check if node_modules exists
if (!(Test-Path "node_modules")) {
    Write-Host "Installing dependencies..." -ForegroundColor Yellow
    npm install
}

# Start the development server on port 3001
Write-Host "Starting development server on http://localhost:3001" -ForegroundColor Green
$env:PORT = 3001
npm start