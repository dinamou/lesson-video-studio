# FHAM AI Video Studio - local renderer launcher
# Compatible with Windows PowerShell 5.1 and PowerShell 7.
# Run from the repository root.
$ErrorActionPreference = "Stop"

if (-not (Test-Path "apps/renderer/src/server.ts")) {
  throw "Run this script from the lesson-video-studio repository root."
}

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  throw "Node.js 22 or newer is required. Install it from https://nodejs.org/ and reopen PowerShell."
}
if (-not (Get-Command cloudflared -ErrorAction SilentlyContinue)) {
  throw "cloudflared is required. Install it with: winget install --id Cloudflare.cloudflared"
}

if (-not $env:FHAM_RENDER_SERVICE_TOKEN) {
  $secureBytes = New-Object byte[] 32
  $rng = [Security.Cryptography.RandomNumberGenerator]::Create()
  try { $rng.GetBytes($secureBytes) } finally { $rng.Dispose() }
  $env:FHAM_RENDER_SERVICE_TOKEN = ([BitConverter]::ToString($secureBytes)).Replace("-", "").ToLowerInvariant()
  Write-Host "Generated a temporary renderer token for this PowerShell session:" -ForegroundColor Yellow
  Write-Host $env:FHAM_RENDER_SERVICE_TOKEN
  Write-Host "Set this exact value as the Cloudflare Worker secret FHAM_RENDER_SERVICE_TOKEN." -ForegroundColor Yellow
}

# Always reconcile renderer workspace dependencies. node_modules may exist
# from before the renderer's Express dependency was added.
Write-Host "Checking/installing renderer workspace dependencies..."
npm install --workspace @lesson-video-studio/renderer
if ($LASTEXITCODE -ne 0) {
  throw "npm could not install renderer dependencies. Fix the npm error above and retry."
}

# Reuse an already-running healthy renderer instead of launching a second
# process on port 8080 (which would fail with EADDRINUSE).
$healthy = $false
try {
  $health = Invoke-RestMethod -Uri "http://127.0.0.1:8080/health" -TimeoutSec 3
  if ($health.ok) {
    $healthy = $true
    Write-Host "An existing renderer is already healthy on port 8080. Reusing it." -ForegroundColor Yellow
  }
} catch {
  $healthy = $false
}

if (-not $healthy) {
  Write-Host "Starting local Remotion renderer on http://127.0.0.1:8080 ..."
  $renderer = Start-Process -FilePath "npm.cmd" -ArgumentList @("run","serve","--workspace","@lesson-video-studio/renderer") -PassThru -NoNewWindow

  # Remotion/tsx can take longer than a few seconds to boot on Windows.
  # Poll health for up to 60 seconds instead of failing on the first slow start.
  $lastHealthError = "Renderer is still starting."
  for ($attempt = 1; $attempt -le 30; $attempt++) {
    Start-Sleep -Seconds 2
    try {
      $health = Invoke-RestMethod -Uri "http://127.0.0.1:8080/health" -TimeoutSec 3
      if ($health.ok) {
        $healthy = $true
        break
      }
      $lastHealthError = "Health endpoint responded but did not report ok."
    } catch {
      $lastHealthError = $_.Exception.Message
    }
  }

  if (-not $healthy) {
    Write-Host "Renderer did not become healthy within 60 seconds." -ForegroundColor Red
    Write-Host "Check the npm output above. Last health-check error: $lastHealthError" -ForegroundColor Yellow
    Write-Host "If you can see 'FHAM Remotion renderer listening on 8080', test it manually with:" -ForegroundColor Yellow
    Write-Host "Invoke-RestMethod http://127.0.0.1:8080/health"
    throw "Renderer startup timed out. The renderer process has been left running for diagnosis."
  }
}

Write-Host "Renderer is healthy. Starting Cloudflare Tunnel..." -ForegroundColor Green
Write-Host "Keep this window open while rendering. Press Ctrl+C to stop the tunnel." -ForegroundColor Yellow
cloudflared tunnel --url http://127.0.0.1:8080
