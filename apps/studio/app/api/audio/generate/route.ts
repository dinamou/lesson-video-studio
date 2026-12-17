import { NextResponse } from "next/server";
import { z } from "zod";

export const runtime = "nodejs";
export const maxDuration = 60;

const requestSchema = z.object({
  text: z.string().trim().min(1).max(5000),
  language: z.enum(["en", "ary"]),
  voiceId: z.string().trim().min(1).max(100).optional()
});

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const parsed = requestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Provide narration text and a supported language." }, { status: 400 });
    }

    const apiKey = process.env.ELEVENLABS_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "ElevenLabs is not configured. Add ELEVENLABS_API_KEY to apps/studio/.env.local and restart the dev server." }, { status: 503 });
    }

    const configuredVoice = parsed.data.language === "ary"
      ? process.env.ELEVENLABS_DARIJA_VOICE_ID
      : process.env.ELEVENLABS_ENGLISH_VOICE_ID;
    const voiceId = parsed.data.voiceId || configuredVoice;
    if (!voiceId) {
      return NextResponse.json({
        error: parsed.data.language === "ary"
          ? "Add ELEVENLABS_DARIJA_VOICE_ID to apps/studio/.env.local."
          : "Add ELEVENLABS_ENGLISH_VOICE_ID to apps/studio/.env.local."
      }, { status: 503 });
    }

    const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}?output_format=mp3_44100_128`, {
      method: "POST",
      headers: {
        "xi-api-key": apiKey,
        "Content-Type": "application/json",
        "Accept": "audio/mpeg"
      },
      body: JSON.stringify({
        text: parsed.data.text,
        model_id: "eleven_multilingual_v2",
        language_code: parsed.data.language === "ary" ? "ar" : "en",
        voice_settings: { stability: 0.48, similarity_boost: 0.78, style: 0.15, use_speaker_boost: true }
      }),
      signal: AbortSignal.timeout(55000)
    });

    if (!response.ok) {
      const status = response.status;
      const message = status === 401
        ? "ElevenLabs rejected the API key. Check your local configuration."
        : status === 422
          ? "ElevenLabs could not process this voice or language. Check the selected voice and language support."
          : status === 429
            ? "ElevenLabs usage limit reached. Check your plan and try again later."
            : "ElevenLabs audio generation failed. Please try again.";
      return NextResponse.json({ error: message }, { status: status === 429 ? 503 : 502 });
    }

    const audio = await response.arrayBuffer();
    return new Response(audio, {
      status: 200,
      headers: {
        "Content-Type": "audio/mpeg",
        "Content-Length": String(audio.byteLength),
        "Cache-Control": "no-store",
        "X-Audio-Provider": "elevenlabs"
      }
    });
  } catch (error) {
    if (error instanceof Error && error.name === "TimeoutError") {
      return NextResponse.json({ error: "Audio generation timed out. Try a shorter narration." }, { status: 504 });
    }
    return NextResponse.json({ error: "Unexpected audio generation error." }, { status: 500 });
  }
}


export async function GET() {
  const apiKey = process.env.ELEVENLABS_API_KEY;
  if (!apiKey) return NextResponse.json({ error: "ElevenLabs is not configured." }, { status: 503 });
  try {
    const response = await fetch("https://api.elevenlabs.io/v1/voices", {
      headers: { "xi-api-key": apiKey, "Accept": "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(20000)
    });
    if (!response.ok) return NextResponse.json({ error: "Could not load ElevenLabs voices. Check the API key and account access." }, { status: 502 });
    const data = await response.json() as { voices?: Array<{ voice_id: string; name: string; category?: string; labels?: Record<string, string> }> };
    return NextResponse.json({
      voices: (data.voices || []).map(voice => ({
        voiceId: voice.voice_id,
        name: voice.name,
        category: voice.category || "voice",
        labels: voice.labels || {}
      }))
    });
  } catch {
    return NextResponse.json({ error: "Could not connect to ElevenLabs." }, { status: 502 });
  }
}
