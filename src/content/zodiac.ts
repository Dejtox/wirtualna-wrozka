import type { L10n } from "./types";

export type Element = "fire" | "earth" | "air" | "water";

export interface ZodiacSign {
  id: string;
  name: L10n;
  element: Element;
  /** Inclusive start [month, day] of the sign (tropical zodiac). */
  start: [number, number];
  end: [number, number];
  glyph: string;
}

export const zodiacSigns: ZodiacSign[] = [
  { id: "aries", name: { pl: "Baran", en: "Aries" }, element: "fire", start: [3, 21], end: [4, 19], glyph: "♈" },
  { id: "taurus", name: { pl: "Byk", en: "Taurus" }, element: "earth", start: [4, 20], end: [5, 20], glyph: "♉" },
  { id: "gemini", name: { pl: "Bliźnięta", en: "Gemini" }, element: "air", start: [5, 21], end: [6, 20], glyph: "♊" },
  { id: "cancer", name: { pl: "Rak", en: "Cancer" }, element: "water", start: [6, 21], end: [7, 22], glyph: "♋" },
  { id: "leo", name: { pl: "Lew", en: "Leo" }, element: "fire", start: [7, 23], end: [8, 22], glyph: "♌" },
  { id: "virgo", name: { pl: "Panna", en: "Virgo" }, element: "earth", start: [8, 23], end: [9, 22], glyph: "♍" },
  { id: "libra", name: { pl: "Waga", en: "Libra" }, element: "air", start: [9, 23], end: [10, 22], glyph: "♎" },
  { id: "scorpio", name: { pl: "Skorpion", en: "Scorpio" }, element: "water", start: [10, 23], end: [11, 21], glyph: "♏" },
  { id: "sagittarius", name: { pl: "Strzelec", en: "Sagittarius" }, element: "fire", start: [11, 22], end: [12, 21], glyph: "♐" },
  { id: "capricorn", name: { pl: "Koziorożec", en: "Capricorn" }, element: "earth", start: [12, 22], end: [1, 19], glyph: "♑" },
  { id: "aquarius", name: { pl: "Wodnik", en: "Aquarius" }, element: "air", start: [1, 20], end: [2, 18], glyph: "♒" },
  { id: "pisces", name: { pl: "Ryby", en: "Pisces" }, element: "water", start: [2, 19], end: [3, 20], glyph: "♓" },
];

export const elementNames: Record<Element, L10n> = {
  fire: { pl: "ogień", en: "fire" },
  earth: { pl: "ziemia", en: "earth" },
  air: { pl: "powietrze", en: "air" },
  water: { pl: "woda", en: "water" },
};

export function getSign(id: string): ZodiacSign | undefined {
  return zodiacSigns.find((s) => s.id === id);
}

/** Sign for a birth date given as "YYYY-MM-DD" (only month and day matter). */
export function signForDate(isoDate: string): ZodiacSign {
  const [, m, d] = isoDate.split("-").map(Number);
  if (!m || !d) throw new Error(`Invalid date: ${isoDate}`);
  const value = m * 100 + d;
  for (const s of zodiacSigns) {
    const from = s.start[0] * 100 + s.start[1];
    const to = s.end[0] * 100 + s.end[1];
    if (from <= to ? value >= from && value <= to : value >= from || value <= to) return s;
  }
  throw new Error(`No sign for ${isoDate}`);
}
