import { config } from "dotenv";
config({ path: ".env.local" });
import { buildAssessmentSystem, KICKOFF_USER } from "../lib/ai/prompts";
import { groqChat, GROQ_AVAILABLE } from "../lib/ai/groq";

async function testLocale(locale: "en" | "ru" | "uz") {
  if (!GROQ_AVAILABLE) {
    console.log(`[${locale}] no GROQ_API_KEY — skipping`);
    return;
  }
  const messages = [
    { role: "system" as const, content: buildAssessmentSystem(locale) },
    { role: "user" as const, content: KICKOFF_USER[locale] },
  ];
  try {
    const raw = await groqChat(messages, { jsonMode: true, maxTokens: 800, temperature: 0.7 });
    const parsed = JSON.parse(raw);
    console.log(`\n[${locale}] message:\n  ${parsed.message}`);
  } catch (e: any) {
    console.error(`[${locale}] error:`, e.message);
  }
}

async function main() {
  for (const l of ["en", "ru", "uz"] as const) {
    await testLocale(l);
  }
}

main();
