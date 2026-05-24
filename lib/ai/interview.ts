import { CLAUDE_AVAILABLE, MODELS, claude } from "./claude";
import { GROQ_AVAILABLE, groqChat } from "./groq";
import { buildAssessmentSystem, buildExtractionPrompt, KICKOFF_USER } from "./prompts";
import { fallbackExtract, fallbackQuestion, fallbackCompletionMessage } from "./fallback-interviewer";
import { TRAIT_KEYS, type TraitKey, clamp } from "./traits";
import { getLocale } from "../i18n";
import type { Locale } from "../i18n";

export type Backend = "claude" | "groq" | "fallback";

export function activeBackend(): Backend {
  if (CLAUDE_AVAILABLE) return "claude";
  if (GROQ_AVAILABLE) return "groq";
  return "fallback";
}

export type Turn = { role: "assistant" | "user"; content: string };

export type InterviewStep =
  | { type: "question"; message: string }
  | {
      type: "complete";
      message: string;
      traits: Record<TraitKey, number>;
      narrative: string;
    };

export async function nextInterviewStep(transcript: Turn[]): Promise<InterviewStep> {
  const backend = activeBackend();
  const locale = await getLocale();
  const userTurns = transcript.filter((t) => t.role === "user").length;
  const isLastTurn = userTurns >= 6;

  if (backend === "fallback") {
    return fallbackStep(transcript, isLastTurn, userTurns, locale);
  }

  try {
    if (backend === "claude" && claude) {
      return await claudeStep(transcript, locale);
    }
    if (backend === "groq") {
      return await groqStep(transcript, locale);
    }
  } catch (err) {
    console.error(`[interview] ${backend} error, falling back:`, err);
  }
  return fallbackStep(transcript, isLastTurn, userTurns, locale);
}

function fallbackStep(
  transcript: Turn[],
  isLastTurn: boolean,
  userTurns: number,
  locale: Locale
): InterviewStep {
  if (transcript.length === 0) {
    return { type: "question", message: fallbackQuestion(locale, 0) };
  }
  if (!isLastTurn) {
    return { type: "question", message: fallbackQuestion(locale, userTurns) };
  }
  const { traits, narrative } = fallbackExtract(transcript, locale);
  return {
    type: "complete",
    message: fallbackCompletionMessage(locale),
    traits,
    narrative,
  };
}

async function claudeStep(transcript: Turn[], locale: Locale): Promise<InterviewStep> {
  if (!claude) throw new Error("claude not initialized");
  const messages: Array<{ role: "user" | "assistant"; content: string }> = [];
  for (const t of transcript) {
    messages.push({ role: t.role === "assistant" ? "assistant" : "user", content: t.content });
  }
  if (messages.length === 0) {
    messages.push({ role: "user", content: KICKOFF_USER[locale] });
  }
  const res = await claude.messages.create({
    model: MODELS.agent,
    max_tokens: 1024,
    system: [
      // Cache the system prompt across turns within the same session for cost/latency.
      // cache_control isn't in the SDK type yet but is supported by the API.
      { type: "text", text: buildAssessmentSystem(locale), cache_control: { type: "ephemeral" } } as any,
    ],
    messages,
  });
  const text = res.content
    .map((b) => (b.type === "text" ? b.text : ""))
    .join("")
    .trim();
  return parseStep(text, transcript, locale);
}

async function groqStep(transcript: Turn[], locale: Locale): Promise<InterviewStep> {
  const messages: Array<{ role: "system" | "user" | "assistant"; content: string }> = [
    { role: "system", content: buildAssessmentSystem(locale) },
  ];
  for (const t of transcript) {
    messages.push({ role: t.role === "assistant" ? "assistant" : "user", content: t.content });
  }
  if (transcript.length === 0) {
    messages.push({ role: "user", content: KICKOFF_USER[locale] });
  }
  const text = await groqChat(messages, { jsonMode: true, maxTokens: 1500, temperature: 0.7 });
  return parseStep(text, transcript, locale);
}

function parseStep(raw: string, transcript: Turn[], locale: Locale = "en"): InterviewStep {
  const acknowledged = locale === "ru" ? "Понял." : locale === "uz" ? "Tushundim." : "Got it.";
  const tellMore = locale === "ru" ? "Расскажи ещё." : locale === "uz" ? "Yana ayting." : "Tell me more.";
  const json = extractJson(raw);
  if (json && typeof json === "object") {
    if (json.type === "question" && typeof json.message === "string") {
      return { type: "question", message: json.message };
    }
    if (json.type === "complete") {
      const traits = sanitizeTraits(json.traits || {});
      return {
        type: "complete",
        message: typeof json.message === "string" ? json.message : acknowledged,
        traits,
        narrative: typeof json.narrative === "string" ? json.narrative : "",
      };
    }
  }
  const userTurns = transcript.filter((t) => t.role === "user").length;
  if (userTurns >= 6) {
    const { traits, narrative } = fallbackExtract(transcript, locale);
    return { type: "complete", message: acknowledged, traits, narrative };
  }
  return {
    type: "question",
    message: raw.replace(/^[`{"\s]+|[`}"\s]+$/g, "") || tellMore,
  };
}

function extractJson(s: string): any {
  // Strip markdown code fences if present
  const cleaned = s.replace(/^```(?:json)?/i, "").replace(/```$/, "").trim();
  try {
    return JSON.parse(cleaned);
  } catch {}
  // Look for the first { ... } block
  const m = cleaned.match(/\{[\s\S]*\}/);
  if (m) {
    try {
      return JSON.parse(m[0]);
    } catch {}
  }
  return null;
}

function sanitizeTraits(input: Record<string, unknown>): Record<TraitKey, number> {
  const out = {} as Record<TraitKey, number>;
  for (const k of TRAIT_KEYS) {
    const v = input[k];
    if (typeof v === "number" && Number.isFinite(v)) out[k] = clamp(v);
    else out[k] = 0.5;
  }
  return out;
}

export async function extractFromTranscript(transcript: Turn[]) {
  const backend = activeBackend();
  const locale = await getLocale();
  try {
    if (backend === "claude" && claude) {
      const res = await claude.messages.create({
        model: MODELS.reasoning,
        max_tokens: 1500,
        messages: [{ role: "user", content: buildExtractionPrompt(transcript, locale) }],
      });
      const text = res.content.map((b) => (b.type === "text" ? b.text : "")).join("");
      const json = extractJson(text);
      if (json && json.traits) {
        return {
          traits: sanitizeTraits(json.traits),
          narrative: typeof json.narrative === "string" ? json.narrative : "",
        };
      }
    } else if (backend === "groq") {
      const text = await groqChat(
        [{ role: "user", content: buildExtractionPrompt(transcript, locale) }],
        { jsonMode: true, maxTokens: 1500, temperature: 0.4 }
      );
      const json = extractJson(text);
      if (json && json.traits) {
        return {
          traits: sanitizeTraits(json.traits),
          narrative: typeof json.narrative === "string" ? json.narrative : "",
        };
      }
    }
  } catch (err) {
    console.error(`[extract] ${backend} error, falling back:`, err);
  }
  return fallbackExtract(transcript, locale);
}
