# FHAM English integration

FHAM AI Video Studio runs as a standalone application and exposes a small authenticated integration endpoint for the FHAM English platform.

## Environment

Set these server-only values in the Studio deployment:

- `FHAM_INTEGRATION_TOKEN`: a long random shared secret.
- `SUPABASE_URL`: the existing FHAM Supabase project URL.
- `SUPABASE_SERVICE_ROLE_KEY`: server-only Supabase service role key. Never expose this to the browser.

Apply `supabase/migrations/001_video_projects.sql` to the target Supabase project.

## Import a project from FHAM

Send `POST /api/integrations/fham/projects` with an Authorization bearer token and JSON body:

```json
{
  "id": "fham-content-job-123",
  "title": "Five common English mistakes",
  "topic": "English mistakes",
  "format": "9:16",
  "scenes": [
    {
      "id": "01",
      "type": "HOOK",
      "title": "Stop scrolling",
      "en": "Here is a common English mistake.",
      "ary": "هادي واحد الغلطة شائعة فالإنجليزية.",
      "visual": "Kinetic typography",
      "seconds": 6
    }
  ]
}
```

The endpoint upserts the project into `public.video_projects` by `external_id`. Check `GET /api/integrations/fham/health` to verify server configuration.

## Security

The shared token and Supabase service role key are server-only. Do not call this endpoint from a public browser with a secret embedded in client code. FHAM's backend should make the request after authenticating the FHAM user.
