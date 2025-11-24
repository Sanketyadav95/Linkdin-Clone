# Quick Netlify Deployment Script
Write-Host "🚀 Preparing LinkedIn Clone for Netlify..." -ForegroundColor Cyan

# Step 1: Build the project
Write-Host "📦 Building production version..." -ForegroundColor Yellow
npm run build

Write-Host ""
Write-Host "✅ Build complete! Your 'build' folder is ready." -ForegroundColor Green
Write-Host ""
Write-Host "🌐 Next steps:" -ForegroundColor Cyan
Write-Host "1. Go to https://netlify.com" -ForegroundColor White
Write-Host "2. Sign up (free)" -ForegroundColor White
Write-Host "3. Drag the 'build' folder to deploy" -ForegroundColor White
Write-Host "4. Your LinkedIn clone will be live instantly!" -ForegroundColor White
Write-Host ""
Write-Host "📁 Build folder location: $(Get-Location)\build" -ForegroundColor Yellow