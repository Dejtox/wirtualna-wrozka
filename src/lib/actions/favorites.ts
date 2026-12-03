"use server";

import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { getCard } from "@/content/cards";
import { db } from "@/db";
import { favorites } from "@/db/schema";
import { getCurrentUser } from "../session";

export async function toggleFavorite(formData: FormData) {
  const user = await getCurrentUser();
  const cardId = String(formData.get("cardId") ?? "");
  if (!user || !getCard(cardId)) return;
  const where = and(eq(favorites.userId, user.id), eq(favorites.cardId, cardId));
  const [existing] = await db.select().from(favorites).where(where).limit(1);
  if (existing) await db.delete(favorites).where(where);
  else await db.insert(favorites).values({ userId: user.id, cardId });
  revalidatePath("/[locale]/cards/[id]", "page");
  revalidatePath("/[locale]/account", "page");
}
