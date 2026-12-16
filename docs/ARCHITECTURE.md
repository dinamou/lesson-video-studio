# Architecture

The UI edits a versioned project document. The intended production path is:

1. Import lesson material.
2. Analyze it into structured teaching content.
3. Generate a bilingual scene script.
4. Validate source fidelity, language, level and quiz correctness.
5. Generate English and Moroccan Darija voice segments and visual assets.
6. Store an immutable render snapshot and enqueue a job.
7. Isolated Remotion/FFmpeg worker renders, runs QA and uploads MP4/subtitles/thumbnail.
8. User previews and approves output.

## Timing
Scene duration should use generated audio metadata plus hold and transition time. Text estimates are planning hints only. Never truncate narration to fit a fixed duration.

## Provider adapters
Keep narrow interfaces for LLM, TTS, illustration, object storage and rendering. Provider-specific payloads should not leak into the project schema.

## Security
The renderer receives an immutable job snapshot and scoped asset URLs, not browser cookies or general user credentials. Queue deliveries must be idempotent. Provider secrets are server-side only.
