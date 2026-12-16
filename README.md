# Lesson Video Studio

Standalone product for creating narrated, animated lesson videos. No FHAM dependency.

## Features in this starter
- Modern editor UI with project title, storyboard, scene inspector and vertical preview.
- Edit English narration and Moroccan Darija explanation separately.
- Add scenes and choose visual styles.
- Shared validated project schema with duration estimation.
- Remotion renderer starter and local MP4 sample render.

## Requirements
Node.js 20+ and npm 10+.

## Run
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Render sample MP4
```bash
npm run render:sample
```
Output: `output/sample-lesson.mp4`.

## Important current limitations
This is the first runnable foundation. Browser draft saving is local only. AI generation, real TTS, illustration generation, authentication, database persistence, cloud queue and object storage are not connected yet. The Render button is currently a product UI action placeholder; the separate sample renderer is runnable after dependency install.

## Product decisions
- English teaching narration followed by Moroccan Darija explanation; no overlapping voices by default.
- MP4 output, portrait 1080×1920 at 30fps initially.
- Duration adapts to actual narration/audio timing; do not force a fixed runtime.
- 16:9 projection export is planned alongside portrait.
- AI must flag missing lesson information instead of inventing source facts.
