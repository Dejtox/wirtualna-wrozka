import { allCards } from "@/content/cards";
import { advice, elementLines, love, luckyColors, openings, work } from "@/content/horoscope-pools";
import type { Locale } from "@/content/types";
import { getSign } from "@/content/zodiac";
import { pick, seededRng } from "../random";

export interface HoroscopeContent {
  sign: string;
  day: string;
  general: string;
  love: string;
  work: string;
  advice: string;
  luckyNumber: number;
  luckyColor: string;
  cardId: string;
}

/** Same sign + same day always gives the same text, in either language. */
export function generateHoroscope(signId: string, day: string, locale: Locale): HoroscopeContent {
  const sign = getSign(signId);
  if (!sign) throw new Error(`Unknown sign ${signId}`);
  const rng = seededRng(`${signId}|${day}`);
  const open = pick(openings, rng);
  const el = pick(elementLines[sign.element], rng);
  return {
    sign: signId,
    day,
    general: `${open[locale]} ${el[locale]}`,
    love: pick(love, rng)[locale],
    work: pick(work, rng)[locale],
    advice: pick(advice, rng)[locale],
    luckyNumber: 1 + Math.floor(rng() * 49),
    luckyColor: pick(luckyColors, rng)[locale],
    cardId: pick(allCards, rng).id,
  };
}
