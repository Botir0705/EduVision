import { eq } from "drizzle-orm";
import { db } from "./db";
import { userSkills, userCertificates, userTargetProfessions, occupations } from "./db/schema";

export type UserContext = {
  skills: string[];
  skillSet: Set<string>;
  certificates: Array<{ name: string }>;
  targetProfessionSlugs: string[]; // resolved to occupation slugs
  targetProfessionsRaw: string[];
};

export const EMPTY_CONTEXT: UserContext = {
  skills: [],
  skillSet: new Set(),
  certificates: [],
  targetProfessionSlugs: [],
  targetProfessionsRaw: [],
};

export async function loadUserContext(userId: string | undefined | null): Promise<UserContext> {
  if (!userId) return EMPTY_CONTEXT;
  const [skills, certs, targets] = await Promise.all([
    db.select().from(userSkills).where(eq(userSkills.userId, userId)),
    db.select().from(userCertificates).where(eq(userCertificates.userId, userId)),
    db.select().from(userTargetProfessions).where(eq(userTargetProfessions.userId, userId)),
  ]);
  const skillList = skills.map((s) => s.skill);
  return {
    skills: skillList,
    skillSet: new Set(skillList.map((s) => s.toLowerCase())),
    certificates: certs.map((c) => ({ name: c.name })),
    targetProfessionsRaw: targets.map((t) => t.profession),
    targetProfessionSlugs: targets.map((t) => t.occupationSlug).filter((s): s is string => !!s),
  };
}

// Returns 0-100 alignment boost based on how many of the user's skills
// appear in this occupation's required skill set.
export function skillBoostForOccupation(occKeySkills: string[] | null | undefined, ctx: UserContext): number {
  if (!occKeySkills || ctx.skillSet.size === 0) return 0;
  let hits = 0;
  for (const occSkill of occKeySkills) {
    const lower = occSkill.toLowerCase();
    for (const userSkill of ctx.skillSet) {
      if (lower.includes(userSkill) || userSkill.includes(lower)) {
        hits++;
        break;
      }
    }
  }
  return Math.min(20, hits * 6); // up to +20 fit points
}
