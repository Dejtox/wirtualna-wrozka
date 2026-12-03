import { and, count, eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import { readings } from "@/db/schema";
import { todayIso } from "./dates";

/** Reading kinds that count towards the daily limit. The card of the day and horoscope do not. */
export const LIMITED_KINDS = ["tarot_three", "crystal_ball"] as const;

export function dailyLimit(): number {
  const n = Number(process.env.DAILY_READING_LIMIT ?? 10);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 10;
}

export async function usedToday(userId: string, day = todayIso()): Promise<number> {
  const [row] = await db
    .select({ n: count() })
    .from(readings)
    .where(and(eq(readings.userId, userId), eq(readings.day, day), inArray(readings.kind, [...LIMITED_KINDS])));
  return row?.n ?? 0;
}

export async function quota(userId: string) {
  const limit = dailyLimit();
  const used = await usedToday(userId);
  return { limit, used, left: Math.max(0, limit - used) };
}
