import { activeBackend } from "@/lib/ai/interview";
import AssessmentChat from "./assessment-chat";
import { getDict, getLocale } from "@/lib/i18n";

export default async function AssessmentPage() {
  const d = await getDict();
  const locale = await getLocale();
  const backend = activeBackend();
  return (
    <div className="mx-auto max-w-3xl px-6 pb-24 pt-8">
      <div className="mb-8 text-center">
        <p className="text-sm font-medium uppercase tracking-widest text-accent-soft">{d.assessment.kicker}</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink-50 md:text-4xl">
          {d.assessment.title}
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-ink-300">{d.assessment.sub}</p>
        <BackendBadge backend={backend} d={d} />
      </div>
      <AssessmentChat
        key={locale}
        labels={{
          header: d.assessment.header,
          progress: d.assessment.progress,
          thinking: d.common.thinking,
          computing: d.common.computing,
          inputPlaceholder: d.assessment.inputPlaceholder,
          send: d.assessment.send,
          inputNote: d.assessment.inputNote,
          portrait: d.assessment.portrait,
          seeMatches: d.assessment.seeMatches,
        }}
      />
    </div>
  );
}

function BackendBadge({
  backend,
  d,
}: {
  backend: "claude" | "groq" | "fallback";
  d: Awaited<ReturnType<typeof getDict>>;
}) {
  if (backend === "claude") {
    return (
      <div className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/5 px-3 py-1 text-xs text-accent-glow">
        <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-soft" />
        {d.assessment.backendClaude}
      </div>
    );
  }
  if (backend === "groq") {
    return (
      <div className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full border border-signal-good/30 bg-signal-good/5 px-3 py-1 text-xs text-signal-good">
        <span className="h-1.5 w-1.5 rounded-full bg-signal-good animate-pulse-soft" />
        {d.assessment.backendGroq}
      </div>
    );
  }
  return (
    <div className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full border border-yellow-500/20 bg-yellow-500/5 px-3 py-1 text-xs text-yellow-200/80">
      {d.assessment.backendFallbackA} <span className="font-mono">GROQ_API_KEY</span>{" "}
      {d.assessment.backendFallbackB} <span className="font-mono">ANTHROPIC_API_KEY</span>{" "}
      {d.assessment.backendFallbackC}
    </div>
  );
}
