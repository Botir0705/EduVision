"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { advanceInterview, finalizeAssessment } from "./actions";

type Turn = { role: "assistant" | "user"; content: string };

type Labels = {
  header: string;
  progress: string;
  thinking: string;
  computing: string;
  inputPlaceholder: string;
  send: string;
  inputNote: string;
  portrait: string;
  seeMatches: string;
};

export default function AssessmentChat({ labels }: { labels: Labels }) {
  const [transcript, setTranscript] = useState<Turn[]>([]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [done, setDone] = useState<{
    message: string;
    traits: Record<string, number>;
    narrative: string;
  } | null>(null);
  const [isPending, startTransition] = useTransition();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (transcript.length === 0 && !thinking) {
      setThinking(true);
      advanceInterview([])
        .then((step) => {
          if (step.type === "question") {
            setTranscript([{ role: "assistant", content: step.message }]);
          }
        })
        .finally(() => setThinking(false));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    scrollerRef.current?.scrollTo({ top: scrollerRef.current.scrollHeight, behavior: "smooth" });
  }, [transcript, thinking, done]);

  async function submit() {
    const text = input.trim();
    if (!text || thinking) return;
    const next: Turn[] = [...transcript, { role: "user", content: text }];
    setTranscript(next);
    setInput("");
    setThinking(true);
    try {
      const step = await advanceInterview(next);
      if (step.type === "question") {
        setTranscript((t) => [...t, { role: "assistant", content: step.message }]);
      } else {
        setTranscript((t) => [...t, { role: "assistant", content: step.message }]);
        setDone({ message: step.message, traits: step.traits, narrative: step.narrative });
      }
    } finally {
      setThinking(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }

  function onKey(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  }

  function continueToDashboard() {
    if (!done) return;
    startTransition(async () => {
      await finalizeAssessment(transcript, done.traits, done.narrative);
    });
  }

  const userTurns = transcript.filter((t) => t.role === "user").length;
  const progress = Math.min(100, Math.round((userTurns / 6) * 100));

  return (
    <div className="surface flex h-[68vh] flex-col overflow-hidden">
      <div className="flex items-center justify-between border-b border-white/5 px-5 py-3 text-xs text-ink-300">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-signal-good animate-pulse-soft" />
          {labels.header}
        </div>
        <div className="flex items-center gap-3">
          <span className="num">
            {userTurns} {labels.progress}
          </span>
          <div className="h-1 w-24 overflow-hidden rounded-full bg-white/5">
            <div
              className="h-full bg-gradient-to-r from-accent to-accent-glow transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <div ref={scrollerRef} className="flex-1 space-y-5 overflow-y-auto px-5 py-6 md:px-8">
        {transcript.map((t, i) => (
          <Bubble key={i} role={t.role} content={t.content} />
        ))}
        {thinking && (
          <div className="flex items-center gap-2 text-ink-400">
            <span className="h-2 w-2 animate-pulse-soft rounded-full bg-accent" />
            <span className="text-xs">{labels.thinking}</span>
          </div>
        )}
      </div>

      {done ? (
        <div className="border-t border-white/5 bg-ink-900/70 p-5">
          <div className="rounded-xl border border-accent/30 bg-accent/5 p-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent-soft">
              {labels.portrait}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-100">{done.narrative}</p>
          </div>
          <div className="mt-4 flex justify-end">
            <button onClick={continueToDashboard} disabled={isPending} className="btn-primary">
              {isPending ? labels.computing : labels.seeMatches}
            </button>
          </div>
        </div>
      ) : (
        <div className="border-t border-white/5 bg-ink-900/70 p-4">
          <div className="flex items-end gap-3">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKey}
              placeholder={labels.inputPlaceholder}
              rows={2}
              disabled={thinking}
              className="flex-1 resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-ink-50 placeholder:text-ink-400 focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/20 disabled:opacity-50"
            />
            <button onClick={submit} disabled={!input.trim() || thinking} className="btn-primary !py-3">
              {labels.send}
            </button>
          </div>
          <p className="mt-2 text-xs text-ink-400">{labels.inputNote}</p>
        </div>
      )}
    </div>
  );
}

function Bubble({ role, content }: { role: "assistant" | "user"; content: string }) {
  const isAI = role === "assistant";
  return (
    <div className={`flex ${isAI ? "justify-start" : "justify-end"} animate-rise`}>
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
          isAI
            ? "border border-white/10 bg-white/[0.04] text-ink-100"
            : "bg-gradient-to-br from-accent to-accent-soft text-white shadow-glow"
        }`}
      >
        {content}
      </div>
    </div>
  );
}
