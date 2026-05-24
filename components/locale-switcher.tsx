"use client";

import { useTransition } from "react";
import { setLocaleAction } from "@/app/actions/locale";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export default function LocaleSwitcher({ current }: { current: Locale }) {
  const [pending, start] = useTransition();

  return (
    <div className="ml-1 flex items-center gap-px rounded-full border border-white/10 bg-white/[0.03] p-0.5 text-xs font-medium">
      {(["en", "ru", "uz"] as const).map((l) => {
        const active = l === current;
        return (
          <button
            key={l}
            disabled={pending || active}
            onClick={() => start(() => setLocaleAction(l))}
            aria-pressed={active}
            className={cn(
              "rounded-full px-2.5 py-1 transition-colors",
              active ? "bg-white/10 text-ink-50" : "text-ink-300 hover:text-ink-50",
              pending && "opacity-50"
            )}
          >
            {l === "en" ? "EN" : l === "ru" ? "РУ" : "UZ"}
          </button>
        );
      })}
    </div>
  );
}
