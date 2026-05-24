// 32-dimensional trait taxonomy used for both user profiles and occupation profiles.
// Each dimension is in [0, 1]. Vector positions are FIXED — do not reorder.

export const TRAIT_KEYS = [
  // Personality (Big Five-derived)
  "openness",
  "conscientiousness",
  "extraversion",
  "agreeableness",
  "stability",
  // Cognitive style
  "analytical",
  "creative",
  "systematic",
  "intuitive",
  "quantitative",
  "verbal",
  "spatial",
  // Interest domains
  "hands_on",
  "investigative",
  "artistic",
  "helping",
  "enterprising",
  "structured_data",
  "technological",
  "life_sciences",
  "design_aesthetic",
  // Work style
  "independence",
  "collaboration",
  "risk_tolerance",
  "structure_preference",
  "impact_motivation",
  "status_motivation",
  "learning_orientation",
  "craft_orientation",
  // Context preference
  "people_facing",
  "data_facing",
  "physical_facing",
] as const;

export type TraitKey = (typeof TRAIT_KEYS)[number];
export const TRAIT_DIM = TRAIT_KEYS.length; // 32

export const TRAIT_LABELS: Record<TraitKey, string> = {
  openness: "Openness to new ideas",
  conscientiousness: "Conscientiousness",
  extraversion: "Extraversion",
  agreeableness: "Agreeableness",
  stability: "Emotional stability",
  analytical: "Analytical thinking",
  creative: "Creative ideation",
  systematic: "Systematic execution",
  intuitive: "Intuitive judgement",
  quantitative: "Quantitative reasoning",
  verbal: "Verbal reasoning",
  spatial: "Spatial reasoning",
  hands_on: "Hands-on, mechanical",
  investigative: "Investigative / research",
  artistic: "Artistic expression",
  helping: "Helping & caring",
  enterprising: "Enterprising / persuasion",
  structured_data: "Structured data / detail",
  technological: "Technology affinity",
  life_sciences: "Life & natural sciences",
  design_aesthetic: "Design & aesthetics",
  independence: "Works independently",
  collaboration: "Works collaboratively",
  risk_tolerance: "Risk tolerance",
  structure_preference: "Prefers structure",
  impact_motivation: "Driven by impact",
  status_motivation: "Driven by status",
  learning_orientation: "Loves learning",
  craft_orientation: "Craft & mastery",
  people_facing: "People-facing work",
  data_facing: "Data-facing work",
  physical_facing: "Physical-world work",
};

export function traitsToVector(traits: Partial<Record<TraitKey, number>>): number[] {
  return TRAIT_KEYS.map((k) => clamp(traits[k] ?? 0.5));
}

export function vectorToTraits(v: number[]): Record<TraitKey, number> {
  const out = {} as Record<TraitKey, number>;
  TRAIT_KEYS.forEach((k, i) => (out[k] = v[i] ?? 0.5));
  return out;
}

export function clamp(x: number, lo = 0, hi = 1) {
  return Math.max(lo, Math.min(hi, x));
}

export function cosine(a: number[], b: number[]): number {
  let dot = 0;
  let na = 0;
  let nb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    na += a[i] * a[i];
    nb += b[i] * b[i];
  }
  const denom = Math.sqrt(na) * Math.sqrt(nb);
  return denom === 0 ? 0 : dot / denom;
}

export function topContributingTraits(
  userVec: number[],
  occVec: number[],
  k = 3
): Array<{ trait: TraitKey; weight: number }> {
  // Per-dim alignment: how much each dimension drives similarity.
  // Higher score when both user and occupation are high in the same trait.
  const contribs = TRAIT_KEYS.map((trait, i) => ({
    trait,
    weight: userVec[i] * occVec[i],
  }));
  return contribs.sort((a, b) => b.weight - a.weight).slice(0, k);
}
