import "dotenv/config";
import { db } from "../lib/db";
import { users, profiles } from "../lib/db/schema";
import { computeMatchesForUser, futureReadinessFrom } from "../lib/matching";
import { traitsToVector, type TraitKey } from "../lib/ai/traits";
import { eq } from "drizzle-orm";

const traits: Record<TraitKey, number> = {
  openness: 0.85, conscientiousness: 0.7, extraversion: 0.4, agreeableness: 0.65, stability: 0.7,
  analytical: 0.9, creative: 0.85, systematic: 0.75, intuitive: 0.6, quantitative: 0.8,
  verbal: 0.6, spatial: 0.85, hands_on: 0.85, investigative: 0.85, artistic: 0.6,
  helping: 0.7, enterprising: 0.5, structured_data: 0.7, technological: 0.95, life_sciences: 0.4,
  design_aesthetic: 0.75, independence: 0.85, collaboration: 0.5, risk_tolerance: 0.6,
  structure_preference: 0.5, impact_motivation: 0.85, status_motivation: 0.5,
  learning_orientation: 0.9, craft_orientation: 0.85, people_facing: 0.4, data_facing: 0.85, physical_facing: 0.4,
};

async function main() {
  const allUsers = await db.select().from(users).limit(1);
  if (allUsers.length === 0) {
    console.error("No demo user — run db:seed first.");
    process.exit(1);
  }
  const userId = allUsers[0].id;

  const matches = await computeMatchesForUser(userId, traits);
  const readiness = futureReadinessFrom(matches, traits);

  const existing = await db.select().from(profiles).where(eq(profiles.userId, userId)).limit(1);
  const values = {
    userId,
    traitVector: traitsToVector(traits),
    traits,
    narrative:
      "You light up around how-and-why questions and you want to make real things in the real world. You go deep when something catches you — solo, headphones on, lost in the work. We'll prioritize careers that fit that shape, not what looks good on a résumé.",
    futureReadiness: readiness.overall,
    resilienceScore: readiness.resilience,
    directionScore: readiness.direction,
    skillScore: readiness.skill,
    lastAssessedAt: new Date(),
  };

  if (existing.length === 0) {
    await db.insert(profiles).values(values);
    console.log("Created demo profile for", userId);
  } else {
    await db.update(profiles).set(values).where(eq(profiles.userId, userId));
    console.log("Updated demo profile for", userId);
  }

  console.log("\nFuture readiness:", readiness);
  console.log("\nTop 5 matches:");
  matches.slice(0, 5).forEach((m, i) => {
    console.log(`  ${i + 1}. ${m.occupation.title.padEnd(30)} fit=${m.fitScore} growth=${m.growthScore} resilience=${m.resilienceScore} composite=${m.composite}`);
  });

  console.log("\nVisit /dashboard with cookie pw_uid=" + userId);
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
