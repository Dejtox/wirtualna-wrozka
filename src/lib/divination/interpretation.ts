import type { Locale } from "@/content/types";
import { cardMeaning, resolveCard, spreads, type DrawnCard, type Spread } from "./tarot";

/**
 * The seam for AI interpretations. Today every reading uses the
 * TemplateInterpreter, which stitches together hand-written meanings.
 * An AI interpreter (e.g. Claude) only has to implement this interface
 * and be returned from getInterpreter(); nothing else in the app changes.
 */
export interface InterpretationInput {
  spread: Spread["id"];
  cards: DrawnCard[];
  question?: string | null;
  locale: Locale;
}

export interface InterpretationSection {
  position: string;
  cardId: string;
  reversed: boolean;
  text: string;
}

export interface Interpretation {
  source: "template" | "ai";
  sections: InterpretationSection[];
  summary: string;
}

export interface Interpreter {
  interpret(input: InterpretationInput): Promise<Interpretation>;
}

export const closing = {
  single: {
    pl: "Wróć do tej karty wieczorem i sprawdź, gdzie dała o sobie znać.",
    en: "Come back to this card in the evening and see where it showed up.",
  },
  three: {
    pl: "Czytaj te trzy karty jak jedno zdanie: to, co było, prowadzi do tego, co jest, a to otwiera drogę dalej.",
    en: "Read these three cards as one sentence: what was leads to what is, and that opens the way ahead.",
  },
};

export class TemplateInterpreter implements Interpreter {
  async interpret({ spread, cards, locale }: InterpretationInput): Promise<Interpretation> {
    const def = spreads[spread];
    const sections = cards.map((drawn, i) => {
      const card = resolveCard(drawn);
      const pos = def.positions[i];
      return {
        position: pos.key,
        cardId: card.id,
        reversed: drawn.reversed,
        text: cardMeaning(drawn, locale),
      };
    });
    return { source: "template", sections, summary: closing[spread][locale] };
  }
}

export function getInterpreter(): Interpreter {
  // Swap for an AI-backed interpreter once AI interpretations launch.
  return new TemplateInterpreter();
}
