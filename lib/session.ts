import { cookies } from "next/headers";
import { db } from "./db";
import { users, profiles } from "./db/schema";
import { eq } from "drizzle-orm";

const COOKIE = "pw_uid";

export async function getOrCreateUser() {
  const c = await cookies();
  const existing = c.get(COOKIE)?.value;
  if (existing) {
    const rows = await db.select().from(users).where(eq(users.id, existing)).limit(1);
    if (rows[0]) return rows[0];
  }
  const [created] = await db.insert(users).values({ region: "US", ageBracket: "16-18" }).returning();
  c.set(COOKIE, created.id, {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 365,
    path: "/",
  });
  return created;
}

export async function getCurrentUser() {
  const c = await cookies();
  const id = c.get(COOKIE)?.value;
  if (!id) return null;
  const rows = await db.select().from(users).where(eq(users.id, id)).limit(1);
  return rows[0] ?? null;
}

export async function getCurrentProfile() {
  const user = await getCurrentUser();
  if (!user) return null;
  const rows = await db.select().from(profiles).where(eq(profiles.userId, user.id)).limit(1);
  return rows[0] ?? null;
}
