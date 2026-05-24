import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { eq } from "drizzle-orm";
import { db } from "./db";
import { users } from "./db/schema";

const COOKIE = "pw_uid";

export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, 10);
}

export async function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}

export async function setSessionCookie(userId: string) {
  const c = await cookies();
  c.set(COOKIE, userId, {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 365,
    path: "/",
  });
}

export async function clearSessionCookie() {
  const c = await cookies();
  c.delete(COOKIE);
}

export async function findUserByEmail(email: string) {
  const rows = await db
    .select()
    .from(users)
    .where(eq(users.email, email.toLowerCase().trim()))
    .limit(1);
  return rows[0] ?? null;
}

export type ValidationError = { field?: string; message: string };

export function validateSignupStep1(input: {
  fullName: string;
  email: string;
  password: string;
  age: number | string;
  gradeClass: string;
}): ValidationError[] {
  const errors: ValidationError[] = [];
  if (!input.fullName || input.fullName.trim().length < 2) {
    errors.push({ field: "fullName", message: "Full name is required" });
  }
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email);
  if (!emailOk) errors.push({ field: "email", message: "Valid email is required" });
  if (!input.password || input.password.length < 8) {
    errors.push({ field: "password", message: "Password must be at least 8 characters" });
  }
  const ageNum = typeof input.age === "string" ? parseInt(input.age, 10) : input.age;
  if (!ageNum || ageNum < 13 || ageNum > 100) {
    errors.push({ field: "age", message: "Age must be between 13 and 100" });
  }
  if (!input.gradeClass || input.gradeClass.trim().length < 1) {
    errors.push({ field: "gradeClass", message: "Grade or class is required" });
  }
  return errors;
}
