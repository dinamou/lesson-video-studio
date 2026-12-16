# Product roadmap

## Milestone 1 — local studio
- [x] Standalone product identity and editor shell
- [x] Edit English and Darija narration separately
- [x] Add scenes and select visual styles
- [x] Shared schema and Remotion sample renderer
- [ ] Persistent projects and real render-job submission

## Milestone 2 — content intelligence
- [ ] Lesson ingestion (paste, PDF, DOCX)
- [ ] Lesson analyzer for outcomes, vocabulary, grammar, examples and practice
- [ ] Bilingual script generation with source-grounding checks
- [ ] Script versions, approval and scene-level regeneration

## Milestone 3 — voice and visuals
- [ ] English TTS adapter
- [ ] Evaluate Moroccan Darija TTS with native-speaker quality review
- [ ] Audio-duration metadata and synchronized captions
- [ ] Illustration generation and reusable motion templates
- [ ] Audio mixing, pauses and pronunciation repeats

## Milestone 4 — production rendering
- [ ] Immutable render snapshots and durable queue
- [ ] Worker leases, retries and idempotency
- [ ] Cloud rendering worker and object storage
- [ ] MP4 QA, thumbnails and subtitle export
- [ ] 16:9 classroom projection preset

## Milestone 5 — product operations
- [ ] Authentication and workspace membership
- [ ] Project, library and asset management
- [ ] Render history, cost accounting and provider settings
- [ ] Usage limits and billing
- [ ] Future external-platform integration adapter (not part of standalone MVP)

## Guardrails
- English teaching segment first, Darija explanation second; no overlapping narration by default.
- Runtime follows generated audio plus designed pauses; do not force a fixed duration.
- Missing source information must be flagged, not invented.
- Keep provider keys server-side.
- Every production render must be reproducible from a versioned snapshot.
