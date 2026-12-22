# FHAM Remotion render service

This service runs Remotion in Node.js. It is deployed separately from the Cloudflare Worker because rendering needs Chromium and FFmpeg.

## Deploy on Render

1. Open Render and choose **New → Blueprint**.
2. Connect the GitHub repository `dinamou/lesson-video-studio`.
3. Render detects the root `render.yaml`. Select **Apply**.
4. When prompted, set `FHAM_RENDER_SERVICE_TOKEN` to a long random secret. Keep this value private.
5. Wait for the service to become Live. Its health endpoint is `https://YOUR-SERVICE.onrender.com/health`.

The blueprint uses the Dockerfile at `apps/renderer/Dockerfile`, the repository root as Docker build context, the Frankfurt region, and `/health` for health checks.

## Connect the Cloudflare Worker

In the Cloudflare Worker `lesson-video-studio`, add these secrets/variables:

- `FHAM_RENDER_SERVICE_URL=https://YOUR-SERVICE.onrender.com/render`
- `FHAM_RENDER_SERVICE_TOKEN` = the exact same secret configured on Render.

You can set secrets with Wrangler:

```bash
npx wrangler secret put FHAM_RENDER_SERVICE_URL
npx wrangler secret put FHAM_RENDER_SERVICE_TOKEN
```

For the URL prompt, enter the full `https://...` URL ending in `/render`. For the token prompt, paste the same random secret used on Render.

## API

- Health check: `GET /health`
- Render endpoint: `POST /render`

The render endpoint accepts JSON with `title`, `format` (9:16 or 16:9), and `scenes`. It returns an MP4 attachment. Scene images may be passed as data URLs.

Use a paid always-on web service for dependable production rendering. Free instances may sleep or time out during long renders.
