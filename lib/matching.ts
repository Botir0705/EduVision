import { sql, eq, inArray } from "drizzle-orm";
import { db } from "./db";
import { matches, occupations, profiles } from "./db/schema";
import { topContributingTraits, traitsToVector, type TraitKey } from "./ai/traits";
import { loadUserContext, skillBoostForOccupation, type UserContext } from "./user-context";

export type EnrichedMatch = {
  occupation: typeof occupations.$inferSelect;
  fitScore: number;
  growthScore: number;
  resilienceScore: number;
  composite: number;
  topFactors: Array<{ trait: TraitKey; weight: number }>;
};

export function growthScoreOf(occ: typeof occupations.$inferSelect): number {
  const pct = occ.growthForecast?.tenYearPct ?? 0;
  // Map [-40, +120] → [0, 100], clipped.
  return Math.max(0, Math.min(100, Math.round(((pct + 40) / 160) * 100)));
}

export function resilienceScoreOf(occ: typeof occupations.$inferSelect): number {
  return Math.max(0, Math.min(100, 100 - occ.aiRisk));
}

export function composite(fit: number, growth: number, resilience: number) {
  // Weighted: fit is paramount, then resilience, then growth.
  return Math.round(0.5 * fit + 0.3 * resilience + 0.2 * growth);
}

export async function computeMatchesForUser(
  userId: string,
  traits: Record<TraitKey, number>
): Promise<EnrichedMatch[]> {
  const userVec = traitsToVector(traits);
  const ctx = await loadUserContext(userId);

  // Pull a wider candidate set so user-stated targets can climb into the top, even if their trait similarity is mid-tier.
  const rows = await db.execute<{
    id: number;
    cosine_distance: number;
  }>(sql`
    SELECT id, (trait_vector <=> ${JSON.stringify(userVec)}::vector) AS cosine_distance
    FROM occupations
    ORDER BY trait_vector <=> ${JSON.stringify(userVec)}::vector ASC
    LIMIT 20
  `);

  const candidateIds = new Set<number>((rows as any).map((r: any) => Number(r.id)));
  const distanceById = new Map<number, number>((rows as any).map((r: any) => [Number(r.id), Number(r.cosine_distance)]));

  // Make sure user-stated target occupations are always considered, even if outside the trait-similarity top-N.
  if (ctx.targetProfessionSlugs.length > 0) {
    const targets = await db
      .select()
      .from(occupations)
      .where(inArray(occupations.slug, ctx.targetProfessionSlugs));
    for (const t of targets) candidateIds.add(t.id);
  }

  if (candidateIds.size === 0) return [];

  const full = await db.select().from(occupations).where(inArray(occupations.id, Array.from(candidateIds)));

  const targetSlugSet = new Set(ctx.targetProfessionSlugs);

  const enriched: EnrichedMatch[] = full
    .map((occ) => {
      const cosDist = distanceById.get(occ.id);
      // If we added it via targets and it wasn't in the cosine list, compute trait similarity manually.
      const traitFitFromVec =
        cosDist != null
          ? Math.max(0, Math.min(100, Math.round((1 - cosDist) * 100)))
          : computeFitFromVec(userVec, (occ.traitVector ?? []) as number[]);

      const skillBoost = skillBoostForOccupation(occ.keySkills ?? null, ctx);
      const targetBoost = targetSlugSet.has(occ.slug) ? 12 : 0;
      const fit = Math.max(0, Math.min(100, traitFitFromVec + skillBoost + targetBoost));

      const growth = growthScoreOf(occ);
      const resilience = resilienceScoreOf(occ);
      const comp = composite(fit, growth, resilience) + (targetSlugSet.has(occ.slug) ? 6 : 0);
      const occVec = occ.traitVector ?? [];
      const topFactors = topContributingTraits(userVec, occVec as number[], 3);
      return {
        occupation: occ,
        fitScore: fit,
        growthScore: growth,
        resilienceScore: resilience,
        composite: Math.min(100, comp),
        topFactors,
      } as EnrichedMatch;
    })
    .sort((a, b) => b.composite - a.composite)
    .slice(0, 8);

  // Persist top matches
  await db.delete(matches).where(eq(matches.userId, userId));
  for (const m of enriched) {
    await db.insert(matches).values({
      userId,
      occupationId: m.occupation.id,
      fitScore: m.fitScore,
      growthScore: m.growthScore,
      resilienceScore: m.resilienceScore,
      composite: m.composite,
      rationale: { topFactors: m.topFactors as any },
    });
  }

  return enriched;
}

function computeFitFromVec(a: number[], b: number[]): number {
  if (a.length === 0 || b.length === 0 || a.length !== b.length) return 50;
  let dot = 0;
  let na = 0;
  let nb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    na += a[i] * a[i];
    nb += b[i] * b[i];
  }
  const denom = Math.sqrt(na) * Math.sqrt(nb);
  const cos = denom === 0 ? 0 : dot / denom;
  return Math.max(0, Math.min(100, Math.round(cos * 100)));
}

export function futureReadinessFrom(matches: EnrichedMatch[], traits: Record<TraitKey, number>) {
  // Composite of: top match composite, learning_orientation, openness, top-3 fit average.
  const topComp = matches[0]?.composite ?? 50;
  const topFitAvg =
    matches.slice(0, 3).reduce((acc, m) => acc + m.fitScore, 0) / Math.max(1, Math.min(3, matches.length));
  const direction = Math.round(0.6 * topComp + 0.4 * topFitAvg);
  const resilience = matches.slice(0, 3).reduce((acc, m) => acc + m.resilienceScore, 0) / Math.max(1, Math.min(3, matches.length));
  const skill = Math.round(
    100 * (0.5 * traits.learning_orientation + 0.3 * traits.craft_orientation + 0.2 * traits.analytical)
  );
  const overall = Math.round(0.4 * direction + 0.35 * resilience + 0.25 * skill);
  return {
    overall,
    direction,
    resilience: Math.round(resilience),
    skill,
  };
}
