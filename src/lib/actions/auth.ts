"use server";

import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { AuthError } from "next-auth";
import { z } from "zod";
import { signIn, signOut } from "@/auth";
import { db } from "@/db";
import { users } from "@/db/schema";
import { redirect } from "@/i18n/navigation";

export type AuthState =
  | { error?: "invalid" | "exists" | "weakPassword" | "badEmail"; email?: string; name?: string }
  | undefined;

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Only allow redirects to our own pages, e.g. "/tarot". */
function safeNext(next: FormDataEntryValue | null) {
  const value = typeof next === "string" ? next : "";
  return value.startsWith("/") && !value.startsWith("//") ? value : "/tarot";
}

function localeOf(formData: FormData) {
  return formData.get("locale") === "en" ? "en" : "pl";
}

/** Signs in without letting Auth.js redirect: its URLs do not know about basePath. */
async function credentialsSignIn(email: unknown, password: unknown): Promise<boolean> {
  try {
    await signIn("credentials", { email, password, redirect: false });
    return true;
  } catch (err) {
    if (err instanceof AuthError) return false;
    throw err;
  }
}

export async function loginAction(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const ok = await credentialsSignIn(formData.get("email"), formData.get("password"));
  if (!ok) return { error: "invalid", email: String(formData.get("email") ?? "") };
  redirect({ href: safeNext(formData.get("next")), locale: localeOf(formData) });
}

const registerSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(8),
  name: z.string().trim().max(60).optional(),
});

export async function registerAction(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const locale = localeOf(formData);
  const parsed = registerSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
    name: formData.get("name") || undefined,
  });
  if (!parsed.success) {
    const field = parsed.error.issues[0]?.path[0];
    return {
      error: field === "password" ? "weakPassword" : "badEmail",
      email: String(formData.get("email") ?? ""),
      name: String(formData.get("name") ?? ""),
    };
  }
  const { email, password, name } = parsed.data;
  const [existing] = await db.select({ id: users.id }).from(users).where(eq(users.email, email)).limit(1);
  if (existing) return { error: "exists", email, name };

  const passwordHash = await bcrypt.hash(password, 11);
  await db.insert(users).values({ email, passwordHash, name: name || null, locale: locale === "en" ? "en" : "pl" });

  const ok = await credentialsSignIn(email, password);
  if (!ok) return { error: "invalid" };
  redirect({ href: safeNext(formData.get("next")), locale });
}

export async function googleAction(formData: FormData) {
  await signIn("google", { redirectTo: `${basePath}/${localeOf(formData)}${safeNext(formData.get("next"))}` });
}

export async function logoutAction(formData: FormData) {
  await signOut({ redirect: false });
  redirect({ href: "/", locale: localeOf(formData) });
}
