import "dotenv/config";
import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import { occupations, users, universities, educationPathways } from "./schema";
import { OCCUPATIONS } from "./occupations-seed";
import { UNIVERSITIES } from "./universities-seed";
import { PATHWAYS } from "./pathways-seed";
import { traitsToVector } from "../ai/traits";
import { sql } from "drizzle-orm";

async function main() {
  const url =
    process.env.DATABASE_URL || "postgres://pathwise:pathwise@localhost:5440/pathwise";
  const client = postgres(url, { max: 1 });
  const db = drizzle(client);

  console.log("Ensuring pgvector extension…");
  await client`CREATE EXTENSION IF NOT EXISTS vector`;

  console.log(`Seeding ${OCCUPATIONS.length} occupations…`);
  for (const spec of OCCUPATIONS) {
    const vec = traitsToVector(spec.traits);
    await db
      .insert(occupations)
      .values({
        slug: spec.slug,
        title: spec.title,
        category: spec.category,
        summary: spec.summary,
        traitVector: vec,
        aiRisk: spec.aiRisk,
        aiRiskGrade: spec.aiRiskGrade,
        aiRiskRationale: spec.aiRiskRationale,
        growthForecast: spec.growthForecast,
        salaryP10: spec.salaryP10,
        salaryP50: spec.salaryP50,
        salaryP90: spec.salaryP90,
        demandTrend: spec.demandTrend,
        requiredEducation: spec.requiredEducation,
        keySkills: spec.keySkills,
        tasks: spec.tasks,
        adjacentOccupations: spec.adjacentOccupations,
        pathways: spec.pathways,
      })
      .onConflictDoUpdate({
        target: occupations.slug,
        set: {
          title: spec.title,
          category: spec.category,
          summary: spec.summary,
          traitVector: vec,
          aiRisk: spec.aiRisk,
          aiRiskGrade: spec.aiRiskGrade,
          aiRiskRationale: spec.aiRiskRationale,
          growthForecast: spec.growthForecast,
          salaryP10: spec.salaryP10,
          salaryP50: spec.salaryP50,
          salaryP90: spec.salaryP90,
          demandTrend: spec.demandTrend,
          requiredEducation: spec.requiredEducation,
          keySkills: spec.keySkills,
          tasks: spec.tasks,
          adjacentOccupations: spec.adjacentOccupations,
          pathways: spec.pathways,
        },
      });
  }

  console.log(`Seeding ${UNIVERSITIES.length} universities…`);
  for (const u of UNIVERSITIES) {
    await db
      .insert(universities)
      .values({
        slug: u.slug,
        name: u.name,
        shortName: u.shortName,
        country: u.country,
        countryCode: u.countryCode,
        region: u.region,
        city: u.city,
        founded: u.founded,
        type: u.type,
        campusType: u.campusType,
        studentBody: u.studentBody,
        internationalPct: u.internationalPct,
        acceptanceRate: u.acceptanceRate,
        tuitionDomestic: u.tuitionDomestic,
        tuitionInternational: u.tuitionInternational,
        livingCost: u.livingCost,
        scholarshipsAvailable: u.scholarshipsAvailable ? 1 : 0,
        scholarshipNote: u.scholarshipNote,
        globalRank: u.globalRank,
        employmentRate6mo: u.employmentRate6mo,
        medianStartingSalary: u.medianStartingSalary,
        futureReadinessScore: u.futureReadinessScore,
        aiProgramsStrength: u.aiProgramsStrength,
        description: u.description,
        languages: u.languages,
        industryPartnerships: u.industryPartnerships,
        careerFit: u.careerFit,
        programs: u.programs,
        notableAlumni: u.notableAlumni,
        accentColor: u.accentColor,
      })
      .onConflictDoUpdate({
        target: universities.slug,
        set: {
          name: u.name,
          shortName: u.shortName,
          country: u.country,
          countryCode: u.countryCode,
          region: u.region,
          city: u.city,
          founded: u.founded,
          type: u.type,
          campusType: u.campusType,
          studentBody: u.studentBody,
          internationalPct: u.internationalPct,
          acceptanceRate: u.acceptanceRate,
          tuitionDomestic: u.tuitionDomestic,
          tuitionInternational: u.tuitionInternational,
          livingCost: u.livingCost,
          scholarshipsAvailable: u.scholarshipsAvailable ? 1 : 0,
          scholarshipNote: u.scholarshipNote,
          globalRank: u.globalRank,
          employmentRate6mo: u.employmentRate6mo,
          medianStartingSalary: u.medianStartingSalary,
          futureReadinessScore: u.futureReadinessScore,
          aiProgramsStrength: u.aiProgramsStrength,
          description: u.description,
          languages: u.languages,
          industryPartnerships: u.industryPartnerships,
          careerFit: u.careerFit,
          programs: u.programs,
          notableAlumni: u.notableAlumni,
          accentColor: u.accentColor,
        },
      });
  }

  console.log(`Seeding ${PATHWAYS.length} education pathways…`);
  for (const p of PATHWAYS) {
    await db
      .insert(educationPathways)
      .values({
        slug: p.slug,
        name: p.name,
        provider: p.provider,
        type: p.type,
        region: p.region,
        country: p.country,
        durationWeeks: p.durationWeeks,
        cost: p.cost,
        isOnline: p.isOnline ? 1 : 0,
        targetOccupations: p.targetOccupations,
        outcomeRate: p.outcomeRate,
        medianOutcomeSalary: p.medianOutcomeSalary,
        description: p.description,
        accentColor: p.accentColor,
      })
      .onConflictDoUpdate({
        target: educationPathways.slug,
        set: {
          name: p.name,
          provider: p.provider,
          type: p.type,
          region: p.region,
          country: p.country,
          durationWeeks: p.durationWeeks,
          cost: p.cost,
          isOnline: p.isOnline ? 1 : 0,
          targetOccupations: p.targetOccupations,
          outcomeRate: p.outcomeRate,
          medianOutcomeSalary: p.medianOutcomeSalary,
          description: p.description,
          accentColor: p.accentColor,
        },
      });
  }

  console.log("Ensuring demo user…");
  const existing = await db.select().from(users).limit(1);
  if (existing.length === 0) {
    await db.insert(users).values({ email: "demo@eduvision.app", region: "US", ageBracket: "16-18" });
  }

  console.log("Seed complete.");
  await client.end();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
