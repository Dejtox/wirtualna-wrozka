export type Locale = "pl" | "en";
export type L10n = Record<Locale, string>;
export type L10nList = Record<Locale, string[]>;

export type Suit = "wands" | "cups" | "swords" | "pentacles";
export type Arcana = "major" | "minor";

export interface TarotCard {
  /** URL slug, stable id, e.g. "the-star", "three-of-cups" */
  id: string;
  arcana: Arcana;
  /** 0–21 for major arcana, 1–14 for minor (11 page, 12 knight, 13 queen, 14 king) */
  number: number;
  suit?: Suit;
  name: L10n;
  keywords: L10nList;
  upright: L10n;
  reversed: L10n;
  symbolism: L10n;
}
