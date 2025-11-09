# GitHub Setup Script
Write-Host "`n=== GitHub Setup Script ===" -ForegroundColor Cyan
Write-Host ""

# Check if git is initialized
if (-not (Test-Path .git)) {
    Write-Host "Initializing git repository..." -ForegroundColor Yellow
    git init
}

# Check if files are staged
$status = git status --porcelain
if ($status) {
    Write-Host "`nStaging files..." -ForegroundColor Yellow
    git add .
    Write-Host "✓ Files staged" -ForegroundColor Green
} else {
    Write-Host "No changes to commit" -ForegroundColor Yellow
}

# Check if there's a commit
$lastCommit = git log -1 --oneline 2>$null
if (-not $lastCommit) {
    Write-Host "`nCreating initial commit..." -ForegroundColor Yellow
    git commit -m "Initial commit: Gold and Silver Pricing App with PWA support"
    Write-Host "✓ Initial commit created" -ForegroundColor Green
}

Write-Host "`n=== Next Steps ===" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. Create a repository on GitHub:" -ForegroundColor White
Write-Host "   https://github.com/new" -ForegroundColor Yellow
Write-Host ""
Write-Host "2. Add remote and push:" -ForegroundColor White
Write-Host "   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git" -ForegroundColor Yellow
Write-Host "   git branch -M main" -ForegroundColor Yellow
Write-Host "   git push -u origin main" -ForegroundColor Yellow
Write-Host ""
Write-Host "3. Deploy to Vercel:" -ForegroundColor White
Write-Host "   https://vercel.com" -ForegroundColor Yellow
Write-Host ""
Write-Host "See GITHUB_SETUP.md for detailed instructions!" -ForegroundColor Cyan
Write-Host ""

