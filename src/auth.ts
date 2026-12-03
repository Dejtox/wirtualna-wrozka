import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import NextAuth, { type NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import { z } from "zod";
import { db } from "./db";
import { users } from "./db/schema";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const googleEnabled = Boolean(process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET);

const credentialsSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(1),
});

const providers: NextAuthConfig["providers"] = [
  Credentials({
    credentials: { email: {}, password: {} },
    async authorize(raw) {
      const parsed = credentialsSchema.safeParse(raw);
      if (!parsed.success) return null;
      const [user] = await db.select().from(users).where(eq(users.email, parsed.data.email)).limit(1);
      if (!user?.passwordHash) return null;
      const ok = await bcrypt.compare(parsed.data.password, user.passwordHash);
      if (!ok) return null;
      return { id: user.id, email: user.email, name: user.name };
    },
  }),
];
if (googleEnabled) providers.push(Google);

export const { handlers, auth, signIn, signOut } = NextAuth({
  basePath: `${basePath}/api/auth`,
  trustHost: true,
  session: { strategy: "jwt" },
  providers,
  pages: { signIn: `${basePath}/pl/login` },
  callbacks: {
    async jwt({ token, user, account }) {
      // Google sign-in: make sure there is a matching row in our users table
      if (account?.provider === "google" && token.email) {
        const email = token.email.toLowerCase();
        const [existing] = await db.select({ id: users.id }).from(users).where(eq(users.email, email)).limit(1);
        if (existing) {
          token.uid = existing.id;
        } else {
          const [created] = await db
            .insert(users)
            .values({ email, name: token.name ?? null, image: (token.picture as string | undefined) ?? null })
            .returning({ id: users.id });
          token.uid = created.id;
        }
      } else if (user?.id) {
        token.uid = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (token.uid && session.user) session.user.id = token.uid as string;
      return session;
    },
  },
});
