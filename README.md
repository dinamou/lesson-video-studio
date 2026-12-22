# FHAM AI Video Studio

Standalone AI-powered short-form video production studio for FHAM English, with a server-side integration endpoint for the FHAM learning platform.

## Current features
- Storyboard editor with editable scenes, English narration and Moroccan Darija explanation.
- Local browser draft persistence and JSON project export.
- AI storyboard generation and narration polishing through Claude or OpenAI.
- Remotion-based MP4 rendering endpoint for portrait, square and landscape output.
- FHAM platform project-import endpoint backed by Supabase.
- Reusable starter storyboard and visual direction library.

## Requirements
- Node.js 20+
- npm 10+
- Install dependencies from the monorepo root with `npm install`.

## Deploy to Cloudflare Workers\n\nConfigure Cloudflare Workers Builds with repository root `/` and build command `npm run build:cloudflare`. Keep the production Deploy command as `npx wrangler deploy`. For non-production branches, enable Worker Previews and use the separate Preview command `npx wrangler preview`; do not run the production Deploy command for feature branches. Both Wrangler configs include an empty `previews` block. The OpenNext adapter writes the Worker bundle to `apps/studio/.open-next/worker.js`; the root `wrangler.jsonc` points to that output.\n\nThe MP4 render API is a proxy to a dedicated Node.js Remotion render service; configure `FHAM_RENDER_SERVICE_URL` and `FHAM_RENDER_SERVICE_TOKEN` as Worker secrets after deploying that service. Remotion rendering is intentionally not executed inside the Cloudflare Worker.\n\n## Run locally
```bash
cp .env.example apps/studio/.env.local
npm run dev
```
Open http://localhost:3000.

Add either `ANTHROPIC_API_KEY` or `OPENAI_API_KEY` to enable custom AI storyboard generation and script polishing. Without a provider key, the storyboard endpoint creates a useful editable starter script.

## Render
Use **Render video** in the studio. The Next.js server bundles the Remotion composition and returns an MP4. Rendering needs a Node.js server with writable temporary storage and sufficient memory/time; serverless hosts may require a dedicated render worker for longer videos.

## FHAM platform integration
See [docs/FHAM_INTEGRATION.md](docs/FHAM_INTEGRATION.md). Apply the SQL migration in `supabase/migrations`, then configure `FHAM_INTEGRATION_TOKEN`, `SUPABASE_URL`, and `SUPABASE_SERVICE_ROLE_KEY` on the server. FHAM's backend should call the authenticated project import endpoint; never expose the integration token or service-role key in browser code.

## Planned provider connections
ElevenLabs voice generation, Gemini visual generation, cloud asset storage, authenticated user workspaces, and a background render queue are not yet connected.
