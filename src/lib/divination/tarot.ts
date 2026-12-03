import { allCards, getCard } from "@/content/cards";
import type { L10n, Locale, TarotCard } from "@/content/types";
import { secureInt } from "../random";

export interface DrawnCard {
  cardId: string;
  reversed: boolean;
}

export interface SpreadPosition {
  key: string;
  label: L10n;
  /** How the position frames the card in the written interpretation */
  lead: L10n;
}

export interface Spread {
  id: "single" | "three";
  size: number;
  positions: SpreadPosition[];
}

export const spreads: Record<Spread["id"], Spread> = {
  single: {
    id: "single",
    size: 1,
    positions: [{ key: "today", label: { pl: "Dziś", en: "Today" }, lead: { pl: "Na dziś", en: "For today" } }],
  },
  three: {
    id: "three",
    size: 3,
    positions: [
      { key: "past", label: { pl: "Przeszłość", en: "Past" }, lead: { pl: "W przeszłości", en: "In the past" } },
      { key: "present", label: { pl: "Teraźniejszość", en: "Present" }, lead: { pl: "Teraz", en: "Right now" } },
      { key: "future", label: { pl: "Przyszłość", en: "Future" }, lead: { pl: "W przyszłości", en: "Ahead" } },
    ],
  },
};

/**
 * Draws `count` distinct cards with a partial Fisher–Yates shuffle over the full deck,
 * using a CSPRNG. Each card is reversed with probability 1/2.
 */
export function drawCards(count: number, rand: (max: number) => number = secureInt): DrawnCard[] {
  if (count < 1 || count > allCards.length) throw new RangeError("Invalid card count");
  const ids = allCards.map((c) => c.id);
  for (let i = 0; i < count; i++) {
    const j = i + rand(ids.length - i);
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  return ids.slice(0, count).map((cardId) => ({ cardId, reversed: rand(2) === 1 }));
}

export function resolveCard(drawn: DrawnCard): TarotCard {
  const card = getCard(drawn.cardId);
  if (!card) throw new Error(`Unknown card ${drawn.cardId}`);
  return card;
}

export function cardMeaning(drawn: DrawnCard, locale: Locale): string {
  const card = resolveCard(drawn);
  return drawn.reversed ? card.reversed[locale] : card.upright[locale];
}
