"use server";

import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import {
  users,
  userSkills,
  userCertificates,
  userTargetProfessions,
  occupations,
} from "@/lib/db/schema";
import {
  hashPassword,
  verifyPassword,
  setSessionCookie,
  clearSessionCookie,
  findUserByEmail,
  validateSignupStep1,
} from "@/lib/auth";
import { getOrCreateUser } from "@/lib/session";

export type ActionResult<T = unknown> =
  | { ok: true; data?: T }
  | { ok: false; error: string; fieldErrors?: Record<string, string> };

export type SignupPayload = {
  fullName: string;
  email: string;
  password: string;
  age: number;
  gradeClass: string;
  skills: string[];
  certificates: Array<{ name: string; fileName?: string | null }>;
  targetProfessions: string[];
};

export async function signupAction(payload: SignupPayload): Promise<ActionResult<{ userId: string }>> {
  const errs = validateSignupStep1({
    fullName: payload.fullName,
    email: payload.email,
    password: payload.password,
    age: payload.age,
    gradeClass: payload.gradeClass,
  });
  if (errs.length > 0) {
    const fieldErrors: Record<string, string> = {};
    for (const e of errs) if (e.field) fieldErrors[e.field] = e.message;
    return { ok: false, error: errs[0].message, fieldErrors };
  }

  const normalizedEmail = payload.email.toLowerCase().trim();
  const existing = await findUserByEmail(normalizedEmail);
  if (existing) {
    return {
      ok: false,
      error: "An account with that email already exists.",
      fieldErrors: { email: "Email already in use" },
    };
  }

  const passwordHash = await hashPassword(payload.password);
  // If the visitor already has an anonymous session, upgrade it instead of creating a new row.
  // This preserves any assessment + matches they may have done before signing up.
  const current = await getOrCreateUser();
  await db
    .update(users)
    .set({
      email: normalizedEmail,
      passwordHash,
      fullName: payload.fullName.trim(),
      age: payload.age,
      gradeClass: payload.gradeClass.trim(),
    })
    .where(eq(users.id, current.id));

  // Skills
  if (payload.skills.length > 0) {
    await db.insert(userSkills).values(
      payload.skills.map((s) => ({ userId: current.id, skill: s.trim() })).filter((s) => s.skill.length > 0)
    );
  }
  // Certificates
  if (payload.certificates.length > 0) {
    await db.insert(userCertificates).values(
      payload.certificates
        .map((c) => ({ userId: current.id, name: c.name.trim(), fileName: c.fileName ?? null }))
        .filter((c) => c.name.length > 0)
    );
  }
  // Target professions — try to match against known occupation slugs
  if (payload.targetProfessions.length > 0) {
    const allOccs = await db.select({ slug: occupations.slug, title: occupations.title }).from(occupations);
    const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "");
    const toInsert = payload.targetProfessions
      .map((p) => {
        const cleaned = p.trim();
        if (!cleaned) return null;
        const target = norm(cleaned);
        const hit = allOccs.find((o) => norm(o.title) === target || norm(o.slug) === target);
        return {
          userId: current.id,
          profession: cleaned,
          occupationSlug: hit?.slug ?? null,
        };
      })
      .filter((x): x is { userId: string; profession: string; occupationSlug: string | null } => x !== null);
    if (toInsert.length > 0) await db.insert(userTargetProfessions).values(toInsert);
  }

  // Session cookie remains the same userId — already set when getOrCreateUser was called.
  await setSessionCookie(current.id);
  revalidatePath("/", "layout");
  return { ok: true, data: { userId: current.id } };
}

export async function loginAction(payload: {
  email: string;
  password: string;
  remember?: boolean;
}): Promise<ActionResult> {
  const email = payload.email?.toLowerCase().trim();
  if (!email || !payload.password) {
    return { ok: false, error: "Email and password are required." };
  }
  const u = await findUserByEmail(email);
  if (!u || !u.passwordHash) {
    return { ok: false, error: "Invalid email or password." };
  }
  const ok = await verifyPassword(payload.password, u.passwordHash);
  if (!ok) return { ok: false, error: "Invalid email or password." };
  await setSessionCookie(u.id);
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function logoutAction() {
  await clearSessionCookie();
  revalidatePath("/", "layout");
  redirect("/");
}

export async function suggestProfessions(query: string): Promise<Array<{ slug: string; title: string }>> {
  const q = (query ?? "").toLowerCase().trim();
  const all = await db.select({ slug: occupations.slug, title: occupations.title }).from(occupations);
  if (!q) return all.slice(0, 8).map((o) => ({ slug: o.slug, title: o.title }));
  return all
    .filter((o) => o.title.toLowerCase().includes(q) || o.slug.includes(q))
    .slice(0, 8)
    .map((o) => ({ slug: o.slug, title: o.title }));
}
