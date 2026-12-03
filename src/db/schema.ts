import { sql } from "drizzle-orm";
import {
  date,
  index,
  jsonb,
  pgTable,
  primaryKey,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull().unique(),
  name: text("name"),
  passwordHash: text("password_hash"),
  image: text("image"),
  zodiacSign: text("zodiac_sign"),
  birthDate: date("birth_date"),
  locale: text("locale").notNull().default("pl"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/**
 * One row per reading. `result` is the drawn data (cards, answer, sign),
 * `interpretation` is the text the user saw. `interpretationSource` is
 * "template" today and "ai" once AI interpretations are switched on.
 */
export const readings = pgTable(
  "readings",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    kind: text("kind").notNull(),
    question: text("question"),
    result: jsonb("result").notNull(),
    interpretation: text("interpretation"),
    interpretationSource: text("interpretation_source").notNull().default("template"),
    locale: text("locale").notNull().default("pl"),
    day: date("day").notNull(),
    note: text("note"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("readings_user_day_idx").on(t.userId, t.day), index("readings_user_created_idx").on(t.userId, t.createdAt)],
);

export const horoscopes = pgTable(
  "horoscopes",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    sign: text("sign").notNull(),
    day: date("day").notNull(),
    locale: text("locale").notNull(),
    content: jsonb("content").notNull(),
    source: text("source").notNull().default("template"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [uniqueIndex("horoscopes_sign_day_locale_idx").on(t.sign, t.day, t.locale)],
);

export const favorites = pgTable(
  "favorites",
  {
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    cardId: text("card_id").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().default(sql`now()`),
  },
  (t) => [primaryKey({ columns: [t.userId, t.cardId] })],
);

export type User = typeof users.$inferSelect;
export type Reading = typeof readings.$inferSelect;
