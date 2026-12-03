"use server";

import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { ballAnswers } from "@/content/crystal-ball";
import { db } from "@/db";
import { readings } from "@/db/schema";
import { redirect } from "@/i18n/navigation";
import { todayIso } from "../dates";
import { askBall } from "../divination/crystal-ball";
import { getInterpreter } from "../divination/interpretation";
import { drawCards, spreads } from "../divination/tarot";
import { quota } from "../limits";
import { getCurrentUser } from "../session";

export type ReadingState = { error?: "limit" | "question" } | undefined;

const questionSchema = z.string().trim().max(240);

function localeOf(formData: FormData) {
  return formData.get("locale") === "en" ? "en" : "pl";
}

async function userOrLogin(locale: "pl" | "en", next: string) {
  const user = await getCurrentUser();
  if (!user) redirect({ href: { pathname: "/login", query: { next } }, locale });
  return user!;
}

function toReading(id: string, locale: "pl" | "en") {
  redirect({ href: { pathname: `/readings/${id}`, query: { fresh: "1" } }, locale });
}

export async function drawDayCardAction(formData: FormData) {
  const locale = localeOf(formData);
  const user = await userOrLogin(locale, "/tarot");
  const day = todayIso();

  const [existing] = await db
    .select({ id: readings.id })
    .from(readings)
    .where(and(eq(readings.userId, user.id), eq(readings.day, day), eq(readings.kind, "tarot_day")))
    .limit(1);
  if (existing) {
    redirect({ href: `/readings/${existing.id}`, locale });
    return;
  }

  const cards = drawCards(1);
  const interpretation = await getInterpreter().interpret({ spread: "single", cards, locale });
  const [row] = await db
    .insert(readings)
    .values({
      userId: user.id,
      kind: "tarot_day",
      result: { spread: "single", cards, ...interpretation },
      interpretation: interpretation.sections.map((s) => s.text).join("\n\n"),
      interpretationSource: interpretation.source,
      locale,
      day,
    })
    .returning({ id: readings.id });
  revalidatePath("/[locale]/journal", "page");
  toReading(row.id, locale);
}

export async function drawThreeAction(_prev: ReadingState, formData: FormData): Promise<ReadingState> {
  const locale = localeOf(formData);
  const user = await userOrLogin(locale, "/tarot");
  const q = await quota(user.id);
  if (q.left <= 0) return { error: "limit" };

  const question = questionSchema.safeParse(formData.get("question") ?? "");
  const cards = drawCards(spreads.three.size);
  const interpretation = await getInterpreter().interpret({
    spread: "three",
    cards,
    question: question.success ? question.data : null,
    locale,
  });
  const [row] = await db
    .insert(readings)
    .values({
      userId: user.id,
      kind: "tarot_three",
      question: question.success && question.data ? question.data : null,
      result: { spread: "three", cards, ...interpretation },
      interpretation: interpretation.sections.map((s) => s.text).join("\n\n"),
      interpretationSource: interpretation.source,
      locale,
      day: todayIso(),
    })
    .returning({ id: readings.id });
  revalidatePath("/[locale]/journal", "page");
  toReading(row.id, locale);
}

export async function askBallAction(_prev: ReadingState, formData: FormData): Promise<ReadingState> {
  const locale = localeOf(formData);
  const user = await userOrLogin(locale, "/crystal-ball");
  const question = questionSchema.min(2).safeParse(formData.get("question") ?? "");
  if (!question.success) return { error: "question" };
  const q = await quota(user.id);
  if (q.left <= 0) return { error: "limit" };

  const index = askBall();
  const answer = ballAnswers[index];
  const [row] = await db
    .insert(readings)
    .values({
      userId: user.id,
      kind: "crystal_ball",
      question: question.data,
      result: { answer: index, tone: answer.tone },
      interpretation: answer.text[locale],
      locale,
      day: todayIso(),
    })
    .returning({ id: readings.id });
  revalidatePath("/[locale]/journal", "page");
  toReading(row.id, locale);
}

export type NoteState = { saved?: boolean } | undefined;

export async function saveNoteAction(_prev: NoteState, formData: FormData): Promise<NoteState> {
  const user = await getCurrentUser();
  const id = String(formData.get("id") ?? "");
  const note = z.string().max(4000).safeParse(formData.get("note") ?? "");
  if (!user || !note.success || !z.string().uuid().safeParse(id).success) return undefined;
  await db
    .update(readings)
    .set({ note: note.data.trim() || null })
    .where(and(eq(readings.id, id), eq(readings.userId, user.id)));
  revalidatePath("/[locale]/journal", "page");
  return { saved: true };
}

export async function deleteReadingAction(formData: FormData) {
  const locale = localeOf(formData);
  const user = await getCurrentUser();
  const id = String(formData.get("id") ?? "");
  if (user && z.string().uuid().safeParse(id).success) {
    await db.delete(readings).where(and(eq(readings.id, id), eq(readings.userId, user.id)));
    revalidatePath("/[locale]/journal", "page");
  }
  redirect({ href: "/journal", locale });
}
