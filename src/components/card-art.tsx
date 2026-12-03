import type { ReactNode } from "react";
import type { Suit, TarotCard } from "@/content/types";

/**
 * Hand-drawn line art for every card. Everything is stroked with
 * currentColor, so each theme decides the ink: gold on navy, or
 * off-white on near-black. The art sits in a 120×200 box.
 */

const majorArt: Record<number, ReactNode> = {
  0: (
    <>
      <path d="M18 150 L62 150 L70 138 L100 138" />
      <path d="M44 150 l-6 18 M58 150 l4 14" />
      <circle cx="88" cy="58" r="12" />
      <path d="M88 40v-6M88 82v-6M106 58h-6M70 58h6" />
      <path d="M40 132 L74 88" />
      <path d="M74 88 c8 -4 14 2 12 9 c-3 7 -12 6 -14 0" />
      <circle cx="34" cy="126" r="5" />
      <path d="M31 126h6M34 123v6" />
    </>
  ),
  1: (
    <>
      <path d="M44 60 c0 -10 14 -10 16 0 c2 10 16 10 16 0 c0 -10 -14 -10 -16 0 c-2 10 -16 10 -16 0z" />
      <path d="M60 76 V132" />
      <path d="M54 76 h12" />
      <path d="M24 140 H96 M30 140 V160 M90 140 V160" />
      <circle cx="40" cy="132" r="5" />
      <path d="M76 128 l4 8 l4 -8z" />
    </>
  ),
  2: (
    <>
      <path d="M30 52 V156 M42 52 V156 M78 52 V156 M90 52 V156" />
      <path d="M28 52 h16 M76 52 h16 M28 156 h16 M76 156 h16" />
      <path d="M68 92 a14 14 0 1 1 0 22 a10 10 0 1 0 0 -22z" />
      <path d="M50 132 h20 M60 126 v12" />
    </>
  ),
  3: (
    <>
      <circle cx="60" cy="84" r="18" />
      <path d="M60 102 V136 M48 120 H72" />
      <path d="M28 160 C30 140 34 128 36 118 M36 118 l-5 -6 M36 126 l-6 -4 M35 134 l-6 -3" />
      <path d="M92 160 C90 140 86 128 84 118 M84 118 l5 -6 M84 126 l6 -4 M85 134 l6 -3" />
      <path d="M48 56 l6 -8 l6 8 l6 -8 l6 8" />
    </>
  ),
  4: (
    <>
      <path d="M34 160 V92 H86 V160" />
      <path d="M34 120 H86" />
      <path d="M40 92 c-8 -10 -4 -20 6 -18 c-6 4 -6 10 -6 18z M80 92 c8 -10 4 -20 -6 -18 c6 4 6 10 6 18z" />
      <path d="M44 66 L50 50 L60 62 L70 50 L76 66 Z" />
      <path d="M60 128 V150 M54 134 h12" />
    </>
  ),
  5: (
    <>
      <circle cx="46" cy="70" r="8" />
      <path d="M52 76 L86 130 M76 114 l-6 4 M82 124 l-6 4" />
      <circle cx="74" cy="70" r="8" />
      <path d="M68 76 L34 130 M44 114 l6 4 M38 124 l6 4" />
      <path d="M60 140 V164 M50 148 H70 M52 156 H68" />
    </>
  ),
  6: (
    <>
      <circle cx="48" cy="110" r="22" />
      <circle cx="72" cy="110" r="22" />
      <path d="M22 70 C40 46 80 46 98 70" />
      <path d="M30 64 l-8 -10 M42 56 l-4 -12 M78 56 l4 -12 M90 64 l8 -10" />
      <circle cx="60" cy="56" r="4" />
    </>
  ),
  7: (
    <>
      <path d="M30 70 H90 L84 82 H36 Z" />
      <path d="M38 82 V128 H82 V82" />
      <circle cx="44" cy="146" r="12" />
      <circle cx="76" cy="146" r="12" />
      <path d="M44 138 v16 M36 146 h16 M76 138 v16 M68 146 h16" />
      <path d="M52 100 l8 -8 l8 8 l-8 8z" />
      <path d="M60 70 V54 M54 60 l6 -6 l6 6" />
    </>
  ),
  8: (
    <>
      <path d="M44 52 c0 -8 12 -8 16 0 c4 8 16 8 16 0 c0 -8 -12 -8 -16 0 c-4 8 -16 8 -16 0z" />
      <circle cx="60" cy="112" r="20" />
      <path d="M60 84 v-4 M80 92 l3 -3 M88 112 h4 M80 132 l3 3 M60 140 v4 M40 132 l-3 3 M32 112 h-4 M40 92 l-3 -3" />
      <path d="M50 118 c6 6 14 6 20 0" />
      <circle cx="53" cy="106" r="1.5" />
      <circle cx="67" cy="106" r="1.5" />
    </>
  ),
  9: (
    <>
      <path d="M60 46 V60" />
      <path d="M46 60 H74 L70 66 H50 Z" />
      <path d="M50 66 V108 H70 V66" />
      <path d="M60 74 l3 8 l8 1 l-6 5 l2 8 l-7 -4 l-7 4 l2 -8 l-6 -5 l8 -1z" />
      <path d="M46 108 H74 M54 108 l-4 8 h20 l-4 -8" />
      <path d="M30 160 L44 136 L56 150 L70 128 L90 160" />
    </>
  ),
  10: (
    <>
      <circle cx="60" cy="102" r="36" />
      <circle cx="60" cy="102" r="22" />
      <circle cx="60" cy="102" r="4" />
      <path d="M60 66 V80 M60 124 V138 M24 102 H38 M82 102 H96 M35 77 l10 10 M75 117 l10 10 M85 77 l-10 10 M45 117 l-10 10" />
      <circle cx="22" cy="54" r="3" />
      <circle cx="98" cy="54" r="3" />
      <circle cx="22" cy="152" r="3" />
      <circle cx="98" cy="152" r="3" />
    </>
  ),
  11: (
    <>
      <path d="M60 46 V158" />
      <path d="M56 54 l4 -10 l4 10" />
      <path d="M30 82 H90" />
      <path d="M30 82 L20 112 H40 Z M90 82 L80 112 H100 Z" />
      <path d="M18 112 c4 8 20 8 24 0 M78 112 c4 8 20 8 24 0" />
      <path d="M46 158 H74" />
    </>
  ),
  12: (
    <>
      <path d="M24 52 H96 M34 52 V160 M86 52 V160" />
      <path d="M60 52 V70" />
      <path d="M60 70 L48 96 M60 70 L72 96 M48 96 L60 120 L72 96" />
      <circle cx="60" cy="130" r="10" />
      <circle cx="60" cy="130" r="16" strokeDasharray="2 4" />
    </>
  ),
  13: (
    <>
      <path d="M22 160 V110 H34 V160 M86 160 V110 H98 V160" />
      <path d="M22 110 l6 -8 l6 8 M86 110 l6 -8 l6 8" />
      <path d="M40 140 a20 20 0 0 1 40 0" />
      <path d="M60 116 v-8 M44 124 l-6 -6 M76 124 l6 -6" />
      <path d="M18 140 H102" />
      <circle cx="60" cy="72" r="10" />
      <path d="M60 62 c4 4 4 8 0 10 c-4 -2 -4 -6 0 -10 M50 72 c4 -4 8 -4 10 0 c-2 4 -6 4 -10 0 M70 72 c-4 -4 -8 -4 -10 0 c2 4 6 4 10 0" />
    </>
  ),
  14: (
    <>
      <path d="M26 78 H48 L44 100 H30 Z M37 100 V112 M31 112 H43" />
      <path d="M72 108 H94 L90 130 H76 Z M83 130 V142 M77 142 H89" />
      <path d="M46 82 C64 82 70 96 76 108" strokeDasharray="3 3" />
      <path d="M30 160 c10 -6 20 -6 30 0 c10 6 20 6 30 0" />
      <path d="M60 46 l4 8 l-4 8 l-4 -8z" />
    </>
  ),
  15: (
    <>
      <path d="M60 52 L72 92 L36 68 H84 L48 92 Z" transform="rotate(180 60 74)" />
      <path d="M40 46 c-6 -6 -4 -14 2 -16 M80 46 c6 -6 4 -14 -2 -16" />
      <path d="M38 118 a8 8 0 1 0 0 16 a8 8 0 1 0 0 -16 M46 126 h28 M82 118 a8 8 0 1 0 0 16 a8 8 0 1 0 0 -16" />
      <path d="M34 160 H86" />
    </>
  ),
  16: (
    <>
      <path d="M44 160 V76 H76 V160" />
      <path d="M40 76 L48 62 H72 L80 76" />
      <path d="M52 62 l-4 -10 l8 4 l4 -8 l4 8 l8 -4 l-4 10" />
      <path d="M54 96 h12 v12 h-12z M54 128 h12 v14 h-12z" />
      <path d="M92 30 L80 56 H90 L76 84" />
      <path d="M24 100 l3 3 M28 118 l3 3 M94 112 l-3 3 M96 130 l-3 3" />
    </>
  ),
  17: (
    <>
      <path d="M60 46 l6 26 l26 6 l-26 6 l-6 26 l-6 -26 l-26 -6 l26 -6z" />
      <path d="M60 60 l3 15 l15 3 l-15 3 l-3 15 l-3 -15 l-15 -3 l15 -3z" />
      <circle cx="26" cy="56" r="2" />
      <circle cx="94" cy="54" r="2" />
      <circle cx="22" cy="104" r="2" />
      <circle cx="98" cy="106" r="2" />
      <path d="M24 150 c12 -8 24 -8 36 0 c12 8 24 8 36 0 M30 160 c10 -5 20 -5 30 0 c10 5 20 5 30 0" />
    </>
  ),
  18: (
    <>
      <path d="M74 50 a28 28 0 1 0 0 52 a22 22 0 1 1 0 -52z" />
      <path d="M52 112 v4 M60 116 v6 M68 112 v4" />
      <path d="M22 160 V126 H32 V160 M88 160 V126 H98 V160" />
      <path d="M40 160 C48 146 52 140 60 132 C68 140 72 146 80 160" />
    </>
  ),
  19: (
    <>
      <circle cx="60" cy="86" r="22" />
      <path d="M60 52 V44 M60 120 V128 M26 86 H18 M94 86 H102 M36 62 l-6 -6 M84 110 l6 6 M84 62 l6 -6 M36 110 l-6 6" />
      <path d="M44 56 c-4 -6 -2 -10 0 -14 M76 56 c4 -6 2 -10 0 -14 M30 76 c-6 -2 -10 0 -14 2 M90 76 c6 -2 10 0 14 2" />
      <path d="M22 160 H98 M30 160 V144 H90 V160" />
      <path d="M38 144 v-6 M50 144 v-6 M62 144 v-6 M74 144 v-6 M84 144 v-6" />
    </>
  ),
  20: (
    <>
      <path d="M30 60 L82 92 M82 92 l8 -14 M82 92 l6 10" />
      <path d="M30 60 l-6 -2 l2 6z" />
      <path d="M52 74 v22 h16 v-12" />
      <path d="M56 84 h8 M60 80 v8" />
      <path d="M26 160 V136 H46 V160 M74 160 V136 H94 V160" />
      <path d="M36 136 v-10 M30 128 l6 -4 l6 4 M84 136 v-10 M78 128 l6 -4 l6 4" />
    </>
  ),
  21: (
    <>
      <ellipse cx="60" cy="104" rx="26" ry="42" />
      <ellipse cx="60" cy="104" rx="20" ry="36" strokeDasharray="1 4" />
      <path d="M50 62 c4 -4 16 -4 20 0 M50 146 c4 4 16 4 20 0" />
      <circle cx="60" cy="90" r="5" />
      <path d="M60 95 V118 M52 104 L68 104 M60 118 L52 132 M60 118 L68 132" />
      <circle cx="22" cy="54" r="5" />
      <circle cx="98" cy="54" r="5" />
      <circle cx="22" cy="156" r="5" />
      <circle cx="98" cy="156" r="5" />
    </>
  ),
};

/** Small suit emblem centred on (0,0), roughly 18 units tall. */
function SuitGlyph({ suit, x, y, s = 1 }: { suit: Suit; x: number; y: number; s?: number }) {
  const t = `translate(${x} ${y}) scale(${s})`;
  switch (suit) {
    case "wands":
      return (
        <g transform={t}>
          <path d="M0 -9 V9 M-2 9 h4" />
          <path d="M0 -4 c3 -1 4 -3 4 -5 M0 1 c-3 -1 -4 -3 -4 -5" />
        </g>
      );
    case "cups":
      return (
        <g transform={t}>
          <path d="M-6 -8 H6 C6 -1 3 1 0 1 C-3 1 -6 -1 -6 -8 Z" />
          <path d="M0 1 V7 M-4 8 H4" />
        </g>
      );
    case "swords":
      return (
        <g transform={t}>
          <path d="M0 -10 L1.5 -7 V4 H-1.5 V-7 Z" />
          <path d="M-5 4 H5 M0 4 V8" />
          <circle cx="0" cy="9.5" r="1.5" />
        </g>
      );
    case "pentacles":
      return (
        <g transform={t}>
          <circle r="8" />
          <path d="M0 -6 L3.5 4.9 L-5.7 -1.9 H5.7 L-3.5 4.9 Z" />
        </g>
      );
  }
}

/** Pip positions for 2–10, inside the 120×200 face (art area y≈44…160). */
const pipLayouts: Record<number, [number, number][]> = {
  2: [[60, 66], [60, 140]],
  3: [[60, 60], [60, 103], [60, 146]],
  4: [[40, 66], [80, 66], [40, 140], [80, 140]],
  5: [[40, 66], [80, 66], [60, 103], [40, 140], [80, 140]],
  6: [[40, 60], [80, 60], [40, 103], [80, 103], [40, 146], [80, 146]],
  7: [[40, 60], [80, 60], [60, 81], [40, 103], [80, 103], [40, 146], [80, 146]],
  8: [[40, 58], [80, 58], [60, 78], [40, 100], [80, 100], [60, 122], [40, 146], [80, 146]],
  9: [[40, 56], [80, 56], [40, 84], [80, 84], [60, 103], [40, 122], [80, 122], [40, 150], [80, 150]],
  10: [[40, 54], [80, 54], [60, 70], [40, 88], [80, 88], [40, 118], [80, 118], [60, 136], [40, 152], [80, 152]],
};

const courtCrowns: Record<number, ReactNode> = {
  // Page: a feathered cap
  11: <path d="M46 70 c4 -10 24 -10 28 0 Z M70 62 c6 -8 12 -10 16 -8 c-4 2 -8 6 -12 12" />,
  // Knight: a helmet with plume
  12: <path d="M48 72 V60 a12 12 0 0 1 24 0 V72 Z M48 64 H72 M60 48 c4 -6 10 -8 14 -6 c-4 2 -8 4 -10 8" />,
  // Queen: rounded crown
  13: <path d="M44 72 L46 56 C50 62 54 62 56 54 C58 62 62 62 64 54 C66 62 70 62 74 56 L76 72 Z" />,
  // King: pointed crown
  14: <path d="M44 72 L44 52 L52 62 L60 48 L68 62 L76 52 L76 72 Z M44 66 H76" />,
};

export function CardArt({ card }: { card: Pick<TarotCard, "arcana" | "number" | "suit"> }) {
  if (card.arcana === "major") return <g className="card-art">{majorArt[card.number]}</g>;
  const suit = card.suit as Suit;
  const n = card.number;
  if (n === 1) {
    return (
      <g className="card-art">
        <circle cx="60" cy="103" r="34" strokeDasharray="1 5" />
        <SuitGlyph suit={suit} x={60} y={103} s={2.6} />
      </g>
    );
  }
  if (n <= 10) {
    return (
      <g className="card-art">
        {pipLayouts[n].map(([x, y], i) => (
          <SuitGlyph key={i} suit={suit} x={x} y={y} s={n > 6 ? 0.95 : 1.15} />
        ))}
      </g>
    );
  }
  return (
    <g className="card-art">
      {courtCrowns[n]}
      <SuitGlyph suit={suit} x={60} y={118} s={2.2} />
      <path d="M36 160 H84" />
    </g>
  );
}

export function CardBackArt() {
  return (
    <g className="card-art">
      <circle cx="60" cy="100" r="30" />
      <circle cx="60" cy="100" r="22" strokeDasharray="1 4" />
      <path d="M70 84 a18 18 0 1 0 0 32 a14 14 0 1 1 0 -32z" />
      <path d="M60 46 l3 8 l-3 8 l-3 -8z M60 138 l3 8 l-3 8 l-3 -8z" />
      <circle cx="30" cy="50" r="1.5" />
      <circle cx="90" cy="50" r="1.5" />
      <circle cx="30" cy="150" r="1.5" />
      <circle cx="90" cy="150" r="1.5" />
    </g>
  );
}
