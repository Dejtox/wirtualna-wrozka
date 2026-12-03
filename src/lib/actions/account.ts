"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { signOut } from "@/auth";
import { getSign, signForDate } from "@/content/zodiac";
import { db } from "@/db";
import { users } from "@/db/schema";
import { redirect } from "@/i18n/navigation";
import { getCurrentUser } from "../session";

export async function setSignAction(formData: FormData) {
  const user = await getCurrentUser();
  const sign = String(formData.get("sign") ?? "");
  if (!user || !getSign(sign)) return;
  await db.update(users).set({ zodiacSign: sign }).where(eq(users.id, user.id));
  revalidatePath("/[locale]/horoscope", "layout");
}

export type ProfileState = { saved?: boolean; error?: "date" } | undefined;

const profileSchema = z.object({
  name: z.string().trim().max(60),
  birthDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .refine((v) => {
      const d = new Date(`${v}T00:00:00Z`);
      return !Number.isNaN(d.getTime()) && d.getUTCFullYear() >= 1900 && d <= new Date();
    })
    .or(z.literal("")),
  sign: z.string(),
});

export async function updateProfileAction(_prev: ProfileState, formData: FormData): Promise<ProfileState> {
  const user = await getCurrentUser();
  if (!user) return undefined;
  const parsed = profileSchema.safeParse({
    name: formData.get("name") ?? "",
    birthDate: formData.get("birthDate") ?? "",
    sign: formData.get("sign") ?? "",
  });
  if (!parsed.success) return { error: "date" };
  const { name, birthDate, sign } = parsed.data;
  // "auto" (or empty) means: work it out from the birth date if there is one
  let zodiacSign: string | null = getSign(sign) ? sign : null;
  if (!zodiacSign && birthDate) zodiacSign = signForDate(birthDate).id;
  await db
    .update(users)
    .set({ name: name || null, birthDate: birthDate || null, zodiacSign })
    .where(eq(users.id, user.id));
  revalidatePath("/[locale]", "layout");
  return { saved: true };
}

export async function deleteAccountAction(formData: FormData) {
  const locale = formData.get("locale") === "en" ? "en" : "pl";
  const user = await getCurrentUser();
  const confirm = String(formData.get("confirm") ?? "").trim().toUpperCase();
  if (!user || !["USUŃ", "USUN", "DELETE"].includes(confirm)) {
    redirect({ href: { pathname: "/account", query: { error: "confirm" } }, locale });
    return;
  }
  // readings and favourites go with the user (ON DELETE CASCADE)
  await db.delete(users).where(eq(users.id, user.id));
  await signOut({ redirect: false });
  redirect({ href: "/", locale });
}
