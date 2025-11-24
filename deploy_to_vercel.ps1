# Quick Vercel Deployment Script
Write-Host "🚀 Deploying LinkedIn Clone to Vercel..." -ForegroundColor Cyan

# Step 1: Build the project
Write-Host "📦 Building production version..." -ForegroundColor Yellow
npm run build

# Step 2: Install Vercel CLI
Write-Host "🔧 Installing Vercel CLI..." -ForegroundColor Yellow
npm install -g vercel

# Step 3: Login and deploy
Write-Host "🌐 Ready to deploy! Run these commands:" -ForegroundColor Green
Write-Host "vercel login" -ForegroundColor White
Write-Host "vercel --prod" -ForegroundColor White
Write-Host ""
Write-Host "✨ Your LinkedIn clone will be live in minutes!" -ForegroundColor Cyan