# FHAM Remotion render service

This service runs Remotion in Node.js. It must be deployed separately from the Cloudflare Worker because rendering needs Chromium and FFmpeg.

## Deploy
Deploy this repository with Docker using `apps/renderer/Dockerfile` as the Dockerfile. Set:
- `PORT=8080` (or the platform-provided port)
- `FHAM_RENDER_SERVICE_TOKEN` to a long random secret matching the Cloudflare Worker secret.

Set the Cloudflare Worker secrets:
- `FHAM_RENDER_SERVICE_URL=https://your-render-service.example/render`
- `FHAM_RENDER_SERVICE_TOKEN=the-same-secret`

Health check: `GET /health`. Render endpoint: `POST /render`.

The service accepts JSON with `title`, `format` (9:16 or 16:9), and `scenes`. It returns an MP4 attachment. Scene images may be passed as data URLs. Use a persistent paid Node/Docker service for production; ephemeral free services may sleep or time out on long renders.
