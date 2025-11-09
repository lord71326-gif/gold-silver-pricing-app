# Script to find your computer's IP address for mobile access
Write-Host "`n=== Finding Your IP Address ===" -ForegroundColor Cyan
Write-Host ""

# Get IPv4 addresses
$adapters = Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.IPAddress -notlike "127.*" -and $_.IPAddress -notlike "169.254.*" }

if ($adapters) {
    Write-Host "Your IP addresses:" -ForegroundColor Green
    foreach ($adapter in $adapters) {
        Write-Host "  - $($adapter.IPAddress)" -ForegroundColor Yellow
    }
    Write-Host ""
    Write-Host "Use this URL on your mobile device:" -ForegroundColor Cyan
    Write-Host "  http://$($adapters[0].IPAddress):3000" -ForegroundColor White -BackgroundColor DarkGreen
    Write-Host ""
    Write-Host "Make sure:" -ForegroundColor Yellow
    Write-Host "  1. Both devices are on the same Wi-Fi network" -ForegroundColor White
    Write-Host "  2. Windows Firewall allows connections on port 3000 and 5000" -ForegroundColor White
    Write-Host ""
} else {
    Write-Host "No network adapters found!" -ForegroundColor Red
}

Write-Host "Press any key to exit..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

