import { NextResponse } from "next/server";
export const runtime = "nodejs";
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const text = body.text;
    const filename = body.filename || "lesson material";
    if (typeof text !== "string" || text.trim().length < 80) return NextResponse.json({ error: "Please provide at least 80 characters of lesson material." }, { status: 400 });
    if (text.length > 30000) return NextResponse.json({ error: "Lesson exceeds the 30,000-character limit. Split it into smaller sections." }, { status: 413 });
    const key = process.env.OPENAI_API_KEY;
    if (!key) return NextResponse.json({ error: "AI is not configured. Add OPENAI_API_KEY to apps/studio/.env.local and restart the dev server." }, { status: 503 });
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + key },
      body: JSON.stringify({
        model: "gpt-4.1-mini", temperature: 0.2, response_format: { type: "json_object" },
        messages: [
          { role: "system", content: "You are an expert English lesson instructional designer. Convert ONLY the supplied source into a concise video storyboard. Never add facts, rules, examples, vocabulary or answers absent from the source. If detail is missing, keep the scene limited and flag the gap in Darija. Return JSON with title and scenes: each scene has type (HOOK, CONCEPT, VOCABULARY, EXAMPLE, PRACTICE or RECAP), title, en, ary, visual (Kinetic typography, Animated diagram, Illustrated scene or Quiz reveal), seconds. Create 4-8 scenes in a teachable progression. English teaches the source; ary is natural Moroccan Darija, not Modern Standard Arabic. Include practice only when supported by source. No markdown." },
          { role: "user", content: "Filename: " + String(filename) + "\n\nSOURCE MATERIAL:\n" + text }
        ]
      })
    });
    const payload = await response.json();
    if (!response.ok) return NextResponse.json({ error: payload.error?.message || "The AI provider request failed." }, { status: response.status });
    const content = payload.choices?.[0]?.message?.content;
    if (!content) return NextResponse.json({ error: "The AI returned an empty response." }, { status: 502 });
    const parsed = JSON.parse(content);
    if (!Array.isArray(parsed.scenes) || parsed.scenes.length === 0) return NextResponse.json({ error: "The AI response did not contain a usable storyboard." }, { status: 502 });
    return NextResponse.json({ title: String(parsed.title || "Imported lesson"), scenes: parsed.scenes.slice(0, 8) });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unexpected analysis error." }, { status: 500 });
  }
}
