import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatMoney(n: number | null | undefined) {
  if (n == null) return "—";
  if (n >= 1000) return `$${Math.round(n / 1000)}k`;
  return `$${n}`;
}

export function gradeColor(grade: "A" | "B" | "C" | "D" | "F" | null | undefined) {
  switch (grade) {
    case "A":
      return "text-signal-good";
    case "B":
      return "text-signal-good";
    case "C":
      return "text-signal-warn";
    case "D":
      return "text-signal-warn";
    case "F":
      return "text-signal-risk";
    default:
      return "text-ink-300";
  }
}

export function pctSigned(n: number) {
  if (n > 0) return `+${n}%`;
  return `${n}%`;
}

import type { Dictionary } from "./i18n";

export function trendLabel(t: string | null | undefined, dict?: Dictionary["trendLabel"]) {
  if (!t) return "—";
  if (dict && t in dict) return dict[t as keyof typeof dict];
  switch (t) {
    case "rapid_growth":
      return "Rapid growth";
    case "growth":
      return "Growing";
    case "stable":
      return "Stable";
    case "decline":
      return "Declining";
    case "rapid_decline":
      return "Eroding fast";
    default:
      return "—";
  }
}

export function trendColor(t: string | null | undefined) {
  switch (t) {
    case "rapid_growth":
      return "text-signal-good";
    case "growth":
      return "text-signal-good";
    case "stable":
      return "text-ink-300";
    case "decline":
      return "text-signal-warn";
    case "rapid_decline":
      return "text-signal-risk";
    default:
      return "text-ink-300";
  }
}
