import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { users, type User } from "@/db/schema";
import { redirect } from "@/i18n/navigation";

export async function getCurrentUser(): Promise<User | null> {
  const session = await auth();
  const id = session?.user?.id;
  if (!id) return null;
  const [user] = await db.select().from(users).where(eq(users.id, id)).limit(1);
  return user ?? null;
}

/** For pages that need an account: sends guests to the login page and back afterwards. */
export async function requireUser(locale: string, returnTo: string): Promise<User> {
  const user = await getCurrentUser();
  if (!user) {
    redirect({ href: { pathname: "/login", query: { next: returnTo } }, locale });
    throw new Error("unreachable");
  }
  return user;
}
