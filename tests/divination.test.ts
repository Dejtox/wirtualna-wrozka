import { describe, expect, it } from "vitest";
import { ballAnswers } from "@/content/crystal-ball";
import { zodiacSigns, signForDate } from "@/content/zodiac";
import { askBall } from "@/lib/divination/crystal-ball";
import { generateHoroscope } from "@/lib/divination/horoscope";
import { TemplateInterpreter } from "@/lib/divination/interpretation";
import { drawCards } from "@/lib/divination/tarot";
import { todayIso } from "@/lib/dates";
import { seededRng } from "@/lib/random";

describe("drawCards", () => {
  it("draws distinct cards", () => {
    for (let i = 0; i < 200; i++) {
      const cards = drawCards(10);
      expect(new Set(cards.map((c) => c.cardId)).size).toBe(10);
    }
  });

  it("can draw the whole deck", () => {
    expect(new Set(drawCards(78).map((c) => c.cardId)).size).toBe(78);
  });

  it("rejects impossible counts", () => {
    expect(() => drawCards(0)).toThrow();
    expect(() => drawCards(79)).toThrow();
  });

  it("is roughly uniform and reverses about half the cards", () => {
    const counts = new Map<string, number>();
    let reversed = 0;
    const N = 39000;
    for (let i = 0; i < N; i++) {
      const [c] = drawCards(1);
      counts.set(c.cardId, (counts.get(c.cardId) ?? 0) + 1);
      if (c.reversed) reversed++;
    }
    expect(counts.size).toBe(78);
    for (const n of counts.values()) {
      expect(n).toBeGreaterThan(350); // expected 500 each
      expect(n).toBeLessThan(650);
    }
    expect(reversed / N).toBeGreaterThan(0.47);
    expect(reversed / N).toBeLessThan(0.53);
  });

  it("uses the injected random source", () => {
    const zero = () => 0;
    expect(drawCards(3, zero).map((c) => c.cardId)).toEqual(["the-fool", "the-magician", "the-high-priestess"]);
  });
});

describe("interpretation", () => {
  it("writes one section per card in the requested language", async () => {
    const cards = [
      { cardId: "the-star", reversed: false },
      { cardId: "the-moon", reversed: true },
      { cardId: "ace-of-cups", reversed: false },
    ];
    const result = await new TemplateInterpreter().interpret({ spread: "three", cards, locale: "en" });
    expect(result.source).toBe("template");
    expect(result.sections.map((s) => s.position)).toEqual(["past", "present", "future"]);
    expect(result.sections[1].text).toContain("fog is lifting");
  });
});

describe("zodiac", () => {
  it.each([
    ["1990-03-21", "aries"],
    ["1990-04-19", "aries"],
    ["1990-04-20", "taurus"],
    ["1990-12-21", "sagittarius"],
    ["1990-12-22", "capricorn"],
    ["1991-01-01", "capricorn"],
    ["1991-01-19", "capricorn"],
    ["1991-01-20", "aquarius"],
    ["2000-02-29", "pisces"],
    ["1985-08-23", "virgo"],
  ])("%s is %s", (date, sign) => {
    expect(signForDate(date).id).toBe(sign);
  });

  it("covers every day of a leap year exactly once", () => {
    const d = new Date(Date.UTC(2024, 0, 1));
    while (d.getUTCFullYear() === 2024) {
      expect(() => signForDate(d.toISOString().slice(0, 10))).not.toThrow();
      d.setUTCDate(d.getUTCDate() + 1);
    }
    expect(zodiacSigns).toHaveLength(12);
  });
});

describe("horoscope", () => {
  it("is stable for a sign and day, and differs between days", () => {
    const a = generateHoroscope("leo", "2026-12-03", "pl");
    expect(generateHoroscope("leo", "2026-12-03", "pl")).toEqual(a);
    const days = ["2026-12-04", "2026-12-05", "2026-12-06"].map((d) => generateHoroscope("leo", d, "pl").general);
    expect(days.some((g) => g !== a.general)).toBe(true);
  });

  it("says the same thing in both languages", () => {
    const pl = generateHoroscope("pisces", "2026-12-03", "pl");
    const en = generateHoroscope("pisces", "2026-12-03", "en");
    expect(en.luckyNumber).toBe(pl.luckyNumber);
    expect(en.cardId).toBe(pl.cardId);
    expect(en.general).not.toBe(pl.general);
  });
});

describe("crystal ball", () => {
  it("has 40 answers and picks a valid one", () => {
    expect(ballAnswers).toHaveLength(40);
    for (let i = 0; i < 100; i++) expect(ballAnswers[askBall()]).toBeDefined();
  });
});

describe("helpers", () => {
  it("seededRng is deterministic", () => {
    const a = seededRng("x");
    const b = seededRng("x");
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);
  });

  it("todayIso uses the Warsaw date", () => {
    // 23:30 UTC on 3 Dec is already 4 Dec in Warsaw
    expect(todayIso(new Date("2026-12-03T23:30:00Z"), "Europe/Warsaw")).toBe("2026-12-04");
  });
});
