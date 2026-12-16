import { z } from "zod";

export const narrationSegmentSchema = z.object({
  id: z.string(),
  language: z.enum(["en", "ary"]),
  role: z.enum(["teacher", "explanation"]),
  text: z.string().min(1),
  voiceId: z.string().optional(),
  audioUrl: z.string().url().optional(),
  durationMs: z.number().int().nonnegative().optional()
});

export const sceneSchema = z.object({
  id: z.string(),
  kind: z.enum(["hook", "concept", "example", "practice", "recap", "quiz"]),
  title: z.string().min(1),
  onScreenText: z.array(z.string()).default([]),
  visual: z.enum(["kinetic-type", "illustration", "diagram", "question"]).default("kinetic-type"),
  narration: z.array(narrationSegmentSchema).default([]),
  holdMs: z.number().int().min(0).default(900),
  backgroundPrompt: z.string().optional()
});

export const lessonVideoProjectSchema = z.object({
  schemaVersion: z.literal(1), id: z.string(), title: z.string().min(1),
  subject: z.string().default("English"), level: z.string().default("A1"),
  languageMode: z.literal("english-plus-darija"),
  format: z.object({width:z.number().int().positive().default(1080),height:z.number().int().positive().default(1920),fps:z.number().int().positive().default(30)}),
  scenes: z.array(sceneSchema).min(1), createdAt:z.string(), updatedAt:z.string()
});
export type NarrationSegment = z.infer<typeof narrationSegmentSchema>;
export type LessonScene = z.infer<typeof sceneSchema>;
export type LessonVideoProject = z.infer<typeof lessonVideoProjectSchema>;

export function estimateSceneDurationMs(scene: LessonScene): number {
  const speech = scene.narration.reduce((sum, item) => sum + (item.durationMs ?? estimateSpeechMs(item.text)), 0);
  return speech + scene.holdMs;
}
export function estimateProjectDurationMs(project: LessonVideoProject): number {
  return project.scenes.reduce((sum, scene) => sum + estimateSceneDurationMs(scene), 0);
}
function estimateSpeechMs(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.round(words / 135 * 60_000);
}
