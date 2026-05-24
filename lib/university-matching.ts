import { db } from "./db";
import { universities } from "./db/schema";
import type { University } from "./db/schema";
import type { UserContext } from "./user-context";

export type UniversityMatch = {
  university: University;
  compatibility: number; // 0-100 overall
  programFit: number;
  programName?: string;
  rationale?: string;
  affordability: number;
  reach: "safety" | "match" | "reach";
};

type Inputs = {
  occupationSlug?: string; // target career
  userRegion?: string; // e.g. "US" — affects domestic-tuition vs international weighting
  budgetUsd?: number; // optional annual budget
  preferredCountry?: string;
  preferredRegion?: string;
  userContext?: UserContext; // skills + target professions
};

export function scoreUniversity(u: University, inputs: Inputs): UniversityMatch {
  // 1. Program fit: from careerFit array (0-100). If career not listed, fall back to AI strength scaled down.
  const fitEntry = u.careerFit?.find((f) => f.occupationSlug === inputs.occupationSlug);
  const programFit = fitEntry?.score ?? Math.max(35, (u.aiProgramsStrength ?? 60) - 25);

  // 2. Affordability: tuition + living for user's domesticity. Score 100 if cheap, 0 if extremely expensive.
  const tuition = pickTuition(u, inputs);
  const livingCost = u.livingCost ?? 15000;
  const totalAnnualCost = tuition + livingCost;
  let affordability: number;
  if (inputs.budgetUsd && inputs.budgetUsd > 0) {
    const ratio = inputs.budgetUsd / totalAnnualCost;
    affordability = Math.max(0, Math.min(100, Math.round(ratio * 80)));
  } else {
    // No budget supplied — generic cheap = good.
    if (totalAnnualCost < 10000) affordability = 100;
    else if (totalAnnualCost < 25000) affordability = 85;
    else if (totalAnnualCost < 45000) affordability = 65;
    else if (totalAnnualCost < 65000) affordability = 45;
    else affordability = 25;
  }

  // 3. Reach: based on acceptance rate.
  let reach: "safety" | "match" | "reach";
  const ar = u.acceptanceRate ?? 50;
  if (ar >= 40) reach = "safety";
  else if (ar >= 15) reach = "match";
  else reach = "reach";

  // 4. Composite weights — bias toward program fit but reward affordability + outcomes.
  const employability = u.employmentRate6mo ?? 80;
  const futureReadiness = u.futureReadinessScore ?? 75;

  // Boosts for geographic preference
  let geoBoost = 0;
  if (inputs.preferredCountry && u.country === inputs.preferredCountry) geoBoost += 4;
  if (inputs.preferredRegion && u.region === inputs.preferredRegion) geoBoost += 2;
  if (inputs.userRegion === "UZ" && u.region === "CIS") geoBoost += 3;
  if (inputs.userRegion === "RU" && u.region === "CIS") geoBoost += 3;

  // Boost for stated target professions: if this uni has career-fit for any of the user's targets, bump it.
  let targetBoost = 0;
  if (inputs.userContext && inputs.userContext.targetProfessionSlugs.length > 0) {
    const targetSet = new Set(inputs.userContext.targetProfessionSlugs);
    const fits = (u.careerFit ?? []).filter((cf) => targetSet.has(cf.occupationSlug));
    if (fits.length > 0) {
      const avgFit = fits.reduce((s, f) => s + f.score, 0) / fits.length;
      // up to +6 if the uni is strongly aligned with the user's stated targets
      targetBoost = Math.min(6, Math.round(avgFit * 0.06));
    }
  }

  const composite = Math.max(
    0,
    Math.min(
      100,
      Math.round(
        0.45 * programFit +
          0.18 * affordability +
          0.18 * employability +
          0.14 * futureReadiness +
          0.05 * Math.min(100, 100 - (u.acceptanceRate ?? 50)) + // slight prestige bias
          geoBoost +
          targetBoost
      )
    )
  );

  return {
    university: u,
    compatibility: composite,
    programFit,
    programName: fitEntry?.programName,
    rationale: fitEntry?.rationale,
    affordability,
    reach,
  };
}

export function pickTuition(u: University, inputs: Inputs): number {
  // If the user's region aligns with the university's country, treat as domestic.
  // Simple heuristic for now — refine when we have explicit residency data.
  const isDomestic =
    (inputs.userRegion === "US" && u.country === "United States") ||
    (inputs.userRegion === "RU" && u.country === "Russia") ||
    (inputs.userRegion === "UZ" && u.country === "Uzbekistan");
  return (isDomestic ? u.tuitionDomestic : u.tuitionInternational) ?? u.tuitionInternational ?? u.tuitionDomestic ?? 0;
}

export async function matchUniversities(inputs: Inputs, limit = 12): Promise<UniversityMatch[]> {
  const all = await db.select().from(universities);
  return all
    .map((u) => scoreUniversity(u, inputs))
    .sort((a, b) => b.compatibility - a.compatibility)
    .slice(0, limit);
}
