import { and, eq } from "drizzle-orm";
import type { Locale } from "@/content/types";
import { db } from "@/db";
import { horoscopes } from "@/db/schema";
import { generateHoroscope, type HoroscopeContent } from "./divination/horoscope";

/**
 * Daily horoscope with a database cache: the first request of the day writes
 * the text, everyone else reads it. Once AI horoscopes arrive, they are written
 * to the same table with source = "ai" and this function returns them as-is.
 */
export async function getDailyHoroscope(sign: string, day: string, locale: Locale): Promise<HoroscopeContent> {
  const [cached] = await db
    .select()
    .from(horoscopes)
    .where(and(eq(horoscopes.sign, sign), eq(horoscopes.day, day), eq(horoscopes.locale, locale)))
    .limit(1);
  if (cached) return cached.content as HoroscopeContent;
  const content = generateHoroscope(sign, day, locale);
  await db.insert(horoscopes).values({ sign, day, locale, content, source: "template" }).onConflictDoNothing();
  return content;
}
