import { describe, expect, it } from "vitest";
import { allCards, getCard, majorArcana, minorArcana } from "@/content/cards";
import en from "../messages/en.json";
import pl from "../messages/pl.json";

describe("deck", () => {
  it("has 78 unique cards: 22 major and 56 minor", () => {
    expect(allCards).toHaveLength(78);
    expect(majorArcana).toHaveLength(22);
    expect(minorArcana).toHaveLength(56);
    expect(new Set(allCards.map((c) => c.id)).size).toBe(78);
  });

  it("has every text in both languages", () => {
    for (const card of allCards) {
      for (const locale of ["pl", "en"] as const) {
        expect(card.name[locale], card.id).toBeTruthy();
        expect(card.upright[locale].length, `${card.id} upright ${locale}`).toBeGreaterThan(30);
        expect(card.reversed[locale].length, `${card.id} reversed ${locale}`).toBeGreaterThan(20);
        expect(card.symbolism[locale].length, `${card.id} symbolism ${locale}`).toBeGreaterThan(20);
        expect(card.keywords[locale].length, `${card.id} keywords ${locale}`).toBeGreaterThanOrEqual(2);
      }
    }
  });

  it("names minor cards in Polish with the suit in genitive", () => {
    expect(getCard("three-of-cups")?.name.pl).toBe("Trójka Kielichów");
    expect(getCard("queen-of-swords")?.name.en).toBe("Queen of Swords");
    expect(getCard("ace-of-pentacles")?.name.pl).toBe("As Denarów");
  });
});

describe("translations", () => {
  function keys(obj: object, prefix = ""): string[] {
    return Object.entries(obj).flatMap(([k, v]) => (typeof v === "object" ? keys(v, `${prefix}${k}.`) : [`${prefix}${k}`]));
  }
  it("pl and en have the same keys", () => {
    expect(keys(en).sort()).toEqual(keys(pl).sort());
  });
});
