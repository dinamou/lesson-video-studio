# Run the FHAM renderer on your Windows PC

This is the no-card testing setup. Your PC must stay on, and this PowerShell window must remain open while rendering.

## One-time setup

1. Install Node.js 22 or newer: https://nodejs.org/
2. Install Cloudflare Tunnel:
   ```powershell
   winget install --id Cloudflare.cloudflared
   ```
3. Download/clone this repository and open PowerShell in its root folder.

## Start the renderer

Run:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
.\scripts\start-local-renderer.ps1
```

The script installs dependencies if needed, starts the Remotion service on port 8080, checks `/health`, then starts a Cloudflare Quick Tunnel. Keep the window open.

Cloudflared prints a public URL similar to `https://random-words.trycloudflare.com`. The render endpoint is that URL plus `/render`.

## Connect FHAM

In the Cloudflare dashboard, open the `lesson-video-studio` Worker and add/update these secrets:

- `FHAM_RENDER_SERVICE_URL`: the public tunnel URL ending in `/render`
- `FHAM_RENDER_SERVICE_TOKEN`: the exact token printed by the launcher

The launcher generates a new token when one is not already set in the current PowerShell session. To reuse a token, set it before launching:

```powershell
$env:FHAM_RENDER_SERVICE_TOKEN = "your-existing-long-random-token"
.\scripts\start-local-renderer.ps1
```

After changing Worker secrets, retry rendering in FHAM AI Video Studio.

## Important limitations

- Quick Tunnel URLs change when the tunnel restarts. Update `FHAM_RENDER_SERVICE_URL` in the Worker each time the URL changes.
- Your PC and internet connection must remain available during a render.
- This setup is for testing, not a permanent production renderer.
- Never commit or share the renderer token.
