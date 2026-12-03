import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { allCards, majorArcana, minorArcana, romanNumerals, suitInfo } from "@/content/cards";
import type { Locale, Suit, TarotCard } from "@/content/types";
import { Link } from "@/i18n/navigation";
import { CardFace } from "@/components/tarot-card";
import { getTheme } from "@/lib/theme";

const groups = ["major", "wands", "cups", "swords", "pentacles"] as const;
type Group = (typeof groups)[number];

export async function generateMetadata({ params }: PageProps<"/[locale]/cards">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "cards" });
  return { title: t("title") };
}

export default async function CardsPage({ params, searchParams }: PageProps<"/[locale]/cards">) {
  const { locale: l } = await params;
  const locale = l as Locale;
  const sp = await searchParams;
  const group = groups.includes(sp.group as Group) ? (sp.group as Group) : null;
  const [t, theme] = await Promise.all([getTranslations("cards"), getTheme()]);

  const sections: { key: Group; title: string; sub: string; cards: TarotCard[] }[] = groups
    .filter((g) => !group || g === group)
    .map((g) =>
      g === "major"
        ? { key: g, title: t("major"), sub: t("count", { count: majorArcana.length }), cards: majorArcana }
        : {
            key: g,
            title: suitInfo[g as Suit].name[locale],
            sub: `${t("element", { element: suitInfo[g as Suit].element[locale] })} · ${suitInfo[g as Suit].theme[locale]}`,
            cards: minorArcana.filter((c) => c.suit === g),
          },
    );

  return (
    <div className="wrap page">
      <header className={`page-head ${theme === "gold" ? "page-head--center" : ""}`}>
        <p className="label label--accent">{t("count", { count: allCards.length })}</p>
        <h1>{t("title")}</h1>
        <p className="lead">{t("lead")}</p>
      </header>

      <nav className="filters" aria-label={t("filter")} style={theme === "gold" ? { justifyContent: "center" } : undefined}>
        <Link href="/cards" aria-current={!group ? "page" : undefined}>
          {t("all")}
        </Link>
        {groups.map((g) => (
          <Link key={g} href={{ pathname: "/cards", query: { group: g } }} aria-current={group === g ? "page" : undefined}>
            {g === "major" ? t("major") : suitInfo[g as Suit].name[locale]}
          </Link>
        ))}
      </nav>

      {sections.map((s) => (
        <section key={s.key} className="deck-group" aria-labelledby={`g-${s.key}`}>
          <div className="deck-group__head">
            <h2 id={`g-${s.key}`}>{s.title}</h2>
            <p className="label">{s.sub}</p>
          </div>
          {theme === "gold" ? (
            <ul className="deck-grid" style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {s.cards.map((card) => (
                <li key={card.id}>
                  <Link href={`/cards/${card.id}`}>
                    <span className="cardframe">
                      <CardFace card={card} locale={locale} />
                    </span>
                    <span className="deck-grid__name">{card.name[locale]}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <ol className="rowlist deck-rows">
              {s.cards.map((card) => (
                <li key={card.id}>
                  <Link href={`/cards/${card.id}`}>
                    <span className="rowlist__left">
                      <span className="rowlist__thumb">
                        <CardFace card={card} locale={locale} />
                      </span>
                      <span className="rowlist__name">{card.name[locale]}</span>
                    </span>
                    <span className="rowlist__meta">
                      {card.arcana === "major" ? `${romanNumerals[card.number]} · ` : ""}
                      {card.keywords[locale].join(", ")}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          )}
        </section>
      ))}
    </div>
  );
}
