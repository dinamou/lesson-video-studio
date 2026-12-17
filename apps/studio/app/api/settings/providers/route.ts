import { NextResponse } from "next/server";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { z } from "zod";

export const runtime = "nodejs";

const schema = z.object({
  elevenLabsKey: z.string().trim().max(500).optional(),
  englishVoiceId: z.string().trim().max(120).optional(),
  darijaVoiceId: z.string().trim().max(120).optional(),
  openAiKey: z.string().trim().max(500).optional()
});

export async function GET() {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ error: "Provider settings can only be edited in local development." }, { status: 403 });
  }
  return NextResponse.json({
    elevenLabsConfigured: Boolean(process.env.ELEVENLABS_API_KEY),
    openAiConfigured: Boolean(process.env.OPENAI_API_KEY),
    englishVoiceConfigured: Boolean(process.env.ELEVENLABS_ENGLISH_VOICE_ID),
    darijaVoiceConfigured: Boolean(process.env.ELEVENLABS_DARIJA_VOICE_ID)
  });
}

export async function POST(request: Request) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ error: "Provider settings can only be edited in local development." }, { status: 403 });
  }
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid provider settings." }, { status: 400 });

  const envPath = path.join(process.cwd(), ".env.local");
  let current = "";
  try { current = await readFile(envPath, "utf8"); } catch { /* create local env file */ }
  const values: Record<string, string | undefined> = {
    ELEVENLABS_API_KEY: parsed.data.elevenLabsKey,
    ELEVENLABS_ENGLISH_VOICE_ID: parsed.data.englishVoiceId,
    ELEVENLABS_DARIJA_VOICE_ID: parsed.data.darijaVoiceId,
    OPENAI_API_KEY: parsed.data.openAiKey
  };
  for (const [key, value] of Object.entries(values)) {
    if (value === undefined || value === "") continue;
    const line = new RegExp(`^${key}=.*$`, "m");
    const safeValue = value.replace(/[\r\n]/g, "");
    current = line.test(current) ? current.replace(line, `${key}=${safeValue}`) : current + `\n${key}=${safeValue}`;
  }
  await writeFile(envPath, current.trimStart(), { encoding: "utf8", mode: 0o600 });
  return NextResponse.json({ saved: true, restartRequired: true });
}
