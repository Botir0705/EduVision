import Anthropic from "@anthropic-ai/sdk";

const hasKey = !!process.env.ANTHROPIC_API_KEY;

export const claude = hasKey
  ? new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
  : null;

export const CLAUDE_AVAILABLE = hasKey;

export const MODELS = {
  agent: "claude-sonnet-4-6",
  reasoning: "claude-opus-4-7",
} as const;
