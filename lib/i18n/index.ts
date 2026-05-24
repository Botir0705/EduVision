import { cookies } from "next/headers";
import { dict, type Locale, type Dictionary } from "./dictionary";

export const LOCALE_COOKIE = "ev_locale";
export const LOCALES: Locale[] = ["en", "ru", "uz"];
export const DEFAULT_LOCALE: Locale = "en";

export async function getLocale(): Promise<Locale> {
  const c = await cookies();
  const v = c.get(LOCALE_COOKIE)?.value as Locale | undefined;
  return v && (LOCALES as string[]).includes(v) ? (v as Locale) : DEFAULT_LOCALE;
}

export async function getDict(): Promise<Dictionary> {
  const locale = await getLocale();
  return dict[locale] as Dictionary;
}

export function dictFor(locale: Locale): Dictionary {
  return dict[locale] as Dictionary;
}

export type { Locale, Dictionary };
