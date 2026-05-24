import { config } from "dotenv";
config({ path: ".env.local" });

import { db } from "../lib/db";
import {
  users,
  userSkills,
  userCertificates,
  userTargetProfessions,
  occupations,
  profiles,
  matches,
} from "../lib/db/schema";
import { eq, inArray } from "drizzle-orm";
import { hashPassword } from "../lib/auth";
import { traitsToVector, type TraitKey } from "../lib/ai/traits";
import { computeMatchesForUser, futureReadinessFrom } from "../lib/matching";

async function main() {
  const email = `test+${Date.now()}@eduvision.app`;
  const password = "testtest123";
  console.log("Creating user:", email);

  const [u] = await db
    .insert(users)
    .values({
      email,
      passwordHash: await hashPassword(password),
      fullName: "Demo Tester",
      age: 17,
      gradeClass: "11th grade",
      region: "US",
    })
    .returning();

  console.log("user id:", u.id);

  await db.insert(userSkills).values([
    { userId: u.id, skill: "Python" },
    { userId: u.id, skill: "Statistics" },
    { userId: u.id, skill: "Public speaking" },
  ]);

  await db.insert(userCertificates).values([{ userId: u.id, name: "AWS Cloud Practitioner" }]);

  // Target professions: pick 2 from the catalog
  const allOccs = await db.select({ slug: occupations.slug, title: occupations.title }).from(occupations);
  const target1 = allOccs.find((o) => o.slug === "physical-therapist")!;
  const target2 = allOccs.find((o) => o.slug === "ai-research-engineer")!;
  await db.insert(userTargetProfessions).values([
    { userId: u.id, profession: target1.title, occupationSlug: target1.slug },
    { userId: u.id, profession: target2.title, occupationSlug: target2.slug },
  ]);

  // Give them a profile with traits that don't naturally lean toward physical-therapist
  // (this user reads as technical) — we want to see if their stated PT goal still surfaces.
  const traits: Record<TraitKey, number> = {} as any;
  const TRAIT_DEFAULTS: Partial<Record<TraitKey, number>> = {
    analytical: 0.85,
    technological: 0.9,
    quantitative: 0.85,
    learning_orientation: 0.9,
    creative: 0.6,
    helping: 0.4,
    hands_on: 0.4,
    investigative: 0.8,
    independence: 0.7,
    data_facing: 0.85,
  };
  for (const k of Object.keys(TRAIT_DEFAULTS) as TraitKey[]) traits[k] = TRAIT_DEFAULTS[k]!;
  for (const k of [
    "openness", "conscientiousness", "extraversion", "agreeableness", "stability",
    "systematic", "intuitive", "verbal", "spatial",
    "artistic", "enterprising", "structured_data", "life_sciences", "design_aesthetic",
    "collaboration", "risk_tolerance", "structure_preference", "impact_motivation",
    "status_motivation", "craft_orientation", "people_facing", "physical_facing",
  ] as TraitKey[]) {
    if (!(k in traits)) traits[k] = 0.5;
  }

  await db.insert(profiles).values({
    userId: u.id,
    traitVector: traitsToVector(traits),
    traits,
    narrative: "Analytical, tech-leaning. Stated PT alongside AI Research as career goals.",
    lastAssessedAt: new Date(),
  });

  const computed = await computeMatchesForUser(u.id, traits);
  const readiness = futureReadinessFrom(computed, traits);

  await db
    .update(profiles)
    .set({
      futureReadiness: readiness.overall,
      resilienceScore: readiness.resilience,
      directionScore: readiness.direction,
      skillScore: readiness.skill,
    })
    .where(eq(profiles.userId, u.id));

  console.log("\nFuture readiness:", readiness);

  // Show top 6 with targeting in mind
  const rows = await db
    .select({ slug: occupations.slug, title: occupations.title, comp: matches.composite, fit: matches.fitScore })
    .from(matches)
    .innerJoin(occupations, eq(matches.occupationId, occupations.id))
    .where(eq(matches.userId, u.id));

  rows.sort((a, b) => b.comp - a.comp);
  console.log("\nTop matches (composite | fit):");
  for (const r of rows) {
    const flag = r.slug === target1.slug || r.slug === target2.slug ? "  ← stated goal" : "";
    console.log(`  ${r.title.padEnd(30)} ${r.comp.toString().padStart(3)} | ${r.fit.toString().padStart(3)}${flag}`);
  }

  // Cleanup
  await db.delete(users).where(eq(users.id, u.id));
  console.log("\nCleaned up test user.");
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
