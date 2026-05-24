import type { Occupation } from "../db/schema";
import type { Locale } from "./index";
import { OCCUPATIONS_I18N, CATEGORY_LABELS, KIND_LABELS } from "./occupations";

// Returns an occupation with overlay applied for the given locale.
// EN is the base (just returns the row). RU/UZ apply overrides field-by-field.
export function localizeOccupation(occ: Occupation, locale: Locale): Occupation {
  if (locale === "en") {
    return {
      ...occ,
      category: CATEGORY_LABELS.en[occ.category] ?? occ.category,
    };
  }

  const override = OCCUPATIONS_I18N[occ.slug]?.[locale];
  if (!override) {
    return {
      ...occ,
      category: CATEGORY_LABELS[locale][occ.category] ?? occ.category,
    };
  }

  // Merge tasks: keep automation scores, swap labels.
  const tasks = (occ.tasks ?? []).map((t, i) => ({
    task: override.tasks?.[i] ?? t.task,
    automation: t.automation,
  }));

  // Merge pathways: keep phase + kind identifiers, swap title/detail; localize kind label.
  const pathways = (occ.pathways ?? []).map((p, i) => ({
    phase: p.phase,
    title: override.pathways?.[i]?.title ?? p.title,
    detail: override.pathways?.[i]?.detail ?? p.detail,
    kind: p.kind,
  }));

  return {
    ...occ,
    title: override.title ?? occ.title,
    category: override.category ?? CATEGORY_LABELS[locale][occ.category] ?? occ.category,
    summary: override.summary ?? occ.summary,
    aiRiskRationale: override.aiRiskRationale ?? occ.aiRiskRationale,
    requiredEducation: override.requiredEducation ?? occ.requiredEducation,
    keySkills: override.keySkills ?? occ.keySkills,
    tasks,
    pathways,
  };
}

export function localizeKind(kind: string, locale: Locale): string {
  return KIND_LABELS[locale]?.[kind] ?? kind;
}
