import { majorArcana } from "./major";
import { minorArcana, suitInfo } from "./minor";
import type { TarotCard } from "../types";

export const allCards: TarotCard[] = [...majorArcana, ...minorArcana];
const byId = new Map(allCards.map((c) => [c.id, c]));

export function getCard(id: string): TarotCard | undefined {
  return byId.get(id);
}

export const romanNumerals = [
  "0", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X",
  "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI",
];

/** Short label shown on a card face: "XVII" for majors, "3" / "Q" style for minors. */
export function cardNumeral(card: TarotCard, locale: "pl" | "en"): string {
  if (card.arcana === "major") return romanNumerals[card.number];
  if (card.number <= 10) return card.number === 1 ? (locale === "pl" ? "As" : "Ace") : String(card.number);
  const courts = locale === "pl" ? ["Paź", "Rycerz", "Królowa", "Król"] : ["Page", "Knight", "Queen", "King"];
  return courts[card.number - 11];
}

export { majorArcana, minorArcana, suitInfo };
