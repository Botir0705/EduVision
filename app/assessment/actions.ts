"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { assessmentSessions, profiles } from "@/lib/db/schema";
import { nextInterviewStep, type Turn, type InterviewStep } from "@/lib/ai/interview";
import { traitsToVector } from "@/lib/ai/traits";
import { computeMatchesForUser, futureReadinessFrom } from "@/lib/matching";
import { getOrCreateUser } from "@/lib/session";

export async function advanceInterview(transcript: Turn[]): Promise<InterviewStep> {
  await getOrCreateUser(); // ensure session cookie
  return await nextInterviewStep(transcript);
}

export async function finalizeAssessment(
  transcript: Turn[],
  traits: Record<string, number>,
  narrative: string
) {
  const user = await getOrCreateUser();
  const traitVec = traitsToVector(traits);

  // Persist session
  await db.insert(assessmentSessions).values({
    userId: user.id,
    transcript: transcript as any,
    extractedTraits: traits as any,
    completedAt: new Date(),
  });

  // Compute matches first (needs vector + DB)
  const matches = await computeMatchesForUser(user.id, traits as any);
  const readiness = futureReadinessFrom(matches, traits as any);

  // Upsert profile
  const existing = await db.select().from(profiles).where(eq(profiles.userId, user.id)).limit(1);
  if (existing.length === 0) {
    await db.insert(profiles).values({
      userId: user.id,
      traitVector: traitVec,
      traits: traits as any,
      narrative,
      futureReadiness: readiness.overall,
      resilienceScore: readiness.resilience,
      directionScore: readiness.direction,
      skillScore: readiness.skill,
      lastAssessedAt: new Date(),
    });
  } else {
    await db
      .update(profiles)
      .set({
        traitVector: traitVec,
        traits: traits as any,
        narrative,
        futureReadiness: readiness.overall,
        resilienceScore: readiness.resilience,
        directionScore: readiness.direction,
        skillScore: readiness.skill,
        lastAssessedAt: new Date(),
      })
      .where(eq(profiles.userId, user.id));
  }

  revalidatePath("/dashboard");
  redirect("/dashboard");
}
