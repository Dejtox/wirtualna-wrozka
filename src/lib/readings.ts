import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { readings, type Reading } from "@/db/schema";
import type { DrawnCard } from "./divination/tarot";

export interface TarotResult {
  spread: "single" | "three";
  cards: DrawnCard[];
  source: "template" | "ai";
  sections: { position: string; cardId: string; reversed: boolean; text: string }[];
  summary: string;
}
export interface BallResult {
  answer: number;
  tone: string;
}

export async function getOwnReading(userId: string, id: string): Promise<Reading | null> {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  const [row] = await db.select().from(readings).where(and(eq(readings.id, id), eq(readings.userId, userId))).limit(1);
  return row ?? null;
}
