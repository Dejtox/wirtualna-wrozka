import { randomUUID } from "node:crypto";
import { sql } from "drizzle-orm";
import { index, integer, primaryKey, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

// SQLite keeps everything in one file, so the app runs on a small machine
// (a Raspberry Pi) without a separate database server. Dates are ISO strings
// ("YYYY-MM-DD"), timestamps are stored as unix milliseconds.
const id = () =>
  text("id")
    .primaryKey()
    .$defaultFn(() => randomUUID());
const createdAt = () =>
  integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .default(sql`(unixepoch('subsec') * 1000)`);

export const users = sqliteTable("users", {
  id: id(),
  email: text("email").notNull().unique(),
  name: text("name"),
  passwordHash: text("password_hash"),
  image: text("image"),
  zodiacSign: text("zodiac_sign"),
  birthDate: text("birth_date"),
  locale: text("locale").notNull().default("pl"),
  createdAt: createdAt(),
});

/**
 * One row per reading. `result` is the drawn data (cards, answer, sign),
 * `interpretation` is the text the user saw. `interpretationSource` is
 * "template" today and "ai" once AI interpretations are switched on.
 */
export const readings = sqliteTable(
  "readings",
  {
    id: id(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    kind: text("kind").notNull(),
    question: text("question"),
    result: text("result", { mode: "json" }).notNull(),
    interpretation: text("interpretation"),
    interpretationSource: text("interpretation_source").notNull().default("template"),
    locale: text("locale").notNull().default("pl"),
    day: text("day").notNull(),
    note: text("note"),
    createdAt: createdAt(),
  },
  (t) => [index("readings_user_day_idx").on(t.userId, t.day), index("readings_user_created_idx").on(t.userId, t.createdAt)],
);

export const horoscopes = sqliteTable(
  "horoscopes",
  {
    id: id(),
    sign: text("sign").notNull(),
    day: text("day").notNull(),
    locale: text("locale").notNull(),
    content: text("content", { mode: "json" }).notNull(),
    source: text("source").notNull().default("template"),
    createdAt: createdAt(),
  },
  (t) => [uniqueIndex("horoscopes_sign_day_locale_idx").on(t.sign, t.day, t.locale)],
);

export const favorites = sqliteTable(
  "favorites",
  {
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    cardId: text("card_id").notNull(),
    createdAt: createdAt(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.cardId] })],
);

export type User = typeof users.$inferSelect;
export type Reading = typeof readings.$inferSelect;
