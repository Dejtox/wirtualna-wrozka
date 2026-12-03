import { zodiacSigns } from "@/content/zodiac";
import type { Locale } from "@/content/types";
import { Link } from "@/i18n/navigation";

function range(start: [number, number], end: [number, number], locale: Locale) {
  const f = (m: number, d: number) => new Intl.DateTimeFormat(locale, { day: "numeric", month: "short" }).format(new Date(2001, m - 1, d));
  return `${f(...start)} – ${f(...end)}`;
}

export function SignGrid({ locale, current, mine }: { locale: Locale; current?: string; mine?: string | null }) {
  return (
    <div className="signs">
      {zodiacSigns.map((s) => (
        <Link
          key={s.id}
          href={`/horoscope/${s.id}`}
          className={`sign ${mine === s.id ? "is-mine" : ""}`}
          aria-current={current === s.id ? "page" : undefined}
        >
          <span className="sign__glyph" aria-hidden="true">
            {s.glyph}&#xFE0E;
          </span>
          <span className="sign__name">{s.name[locale]}</span>
          <span className="label">{range(s.start, s.end, locale)}</span>
        </Link>
      ))}
    </div>
  );
}
