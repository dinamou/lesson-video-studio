import { NextResponse } from "next/server";
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs/promises";
import { z } from "zod";

export const runtime = "nodejs";
export const maxDuration = 300;

const schema = z.object({
  title: z.string().trim().min(1).max(180),
  scenes: z.array(z.object({
    id: z.string().max(40),
    type: z.string().max(50),
    title: z.string().trim().min(1).max(180),
    en: z.string().max(5000),
    ary: z.string().max(5000),
    visual: z.string().max(100),
    seconds: z.number().int().min(3).max(180)
  })).min(1).max(60)
});

export async function POST(request: Request) {
  try {
    const parsed = schema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) return NextResponse.json({ error: "Check the lesson title and scenes before rendering." }, { status: 400 });

    const root = path.resolve(process.cwd(), "../renderer");
    const entryPoint = path.join(root, "src/index.ts");
    await fs.access(entryPoint);
    const outputDir = path.join(process.cwd(), "public", "renders");
    await fs.mkdir(outputDir, { recursive: true });
    const renderId = `lesson-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const outputLocation = path.join(outputDir, `${renderId}.mp4`);
    const serveUrl = await bundle({ entryPoint, webpackOverride: config => config });
    const scenes = parsed.data.scenes.map(scene => ({
      kind: scene.type,
      title: scene.title,
      english: scene.en,
      darija: scene.ary,
      durationSeconds: scene.seconds
    }));
    const inputProps = { title: parsed.data.title, scenes };
    const composition = await selectComposition({ serveUrl, id: "LessonVideo", inputProps });
    await renderMedia({ composition, serveUrl, codec: "h264", outputLocation, inputProps, audioCodec: "aac" });
    return NextResponse.json({ success: true, videoUrl: `/renders/${renderId}.mp4`, filename: `${renderId}.mp4`, durationSeconds: parsed.data.scenes.reduce((sum, scene) => sum + scene.seconds, 0) });
  } catch (error) {
    console.error("Lesson render failed", error);
    return NextResponse.json({ error: error instanceof Error ? error.message : "Video rendering failed. Check the local renderer installation." }, { status: 500 });
  }
}
