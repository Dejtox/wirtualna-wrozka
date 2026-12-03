import { cardNumeral } from "@/content/cards";
import type { Locale, TarotCard } from "@/content/types";
import { CardArt, CardBackArt } from "./card-art";

function nameSize(name: string) {
  // Keep long minor-arcana names inside the frame
  return Math.min(8, 118 / Math.max(name.length, 1));
}

export function CardFace({
  card,
  locale,
  reversed = false,
  className = "",
}: {
  card: TarotCard;
  locale: Locale;
  reversed?: boolean;
  className?: string;
}) {
  const name = card.name[locale];
  return (
    <svg
      viewBox="0 0 120 200"
      className={`tcard tcard--face ${reversed ? "is-reversed" : ""} ${className}`}
      role="img"
      aria-label={reversed ? `${name} (${locale === "pl" ? "odwrócona" : "reversed"})` : name}
    >
      <rect className="tcard__bg" x="0" y="0" width="120" height="200" rx="3" />
      <rect className="tcard__frame" x="4.5" y="4.5" width="111" height="191" rx="1.5" />
      <rect className="tcard__frame tcard__frame--inner" x="8.5" y="8.5" width="103" height="183" rx="1" />
      <text className="tcard__numeral" x="60" y="26" textAnchor="middle">
        {cardNumeral(card, locale)}
      </text>
      <g className="tcard__ink" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <CardArt card={card} />
      </g>
      <path className="tcard__rule" d="M30 170 H90" />
      <text className="tcard__name" x="60" y="183" textAnchor="middle" style={{ fontSize: nameSize(name) }}>
        {name}
      </text>
    </svg>
  );
}

export function CardBack({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 200" className={`tcard tcard--back ${className}`} aria-hidden="true">
      <defs>
        <pattern id="tcard-hatch" width="6" height="6" patternUnits="userSpaceOnUse">
          <path d="M0 6 L6 0" className="tcard__hatch" />
        </pattern>
      </defs>
      <rect className="tcard__bg" x="0" y="0" width="120" height="200" rx="3" />
      <rect className="tcard__pattern" x="8.5" y="8.5" width="103" height="183" fill="url(#tcard-hatch)" />
      <rect className="tcard__frame" x="4.5" y="4.5" width="111" height="191" rx="1.5" />
      <rect className="tcard__frame tcard__frame--inner" x="8.5" y="8.5" width="103" height="183" rx="1" />
      <rect className="tcard__bg tcard__medallion" x="26" y="62" width="68" height="76" />
      <g className="tcard__ink" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
        <CardBackArt />
      </g>
    </svg>
  );
}
