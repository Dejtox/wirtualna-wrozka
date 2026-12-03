import { and, eq } from "drizzle-orm";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { allCards, getCard, romanNumerals, suitInfo } from "@/content/cards";
import type { Locale } from "@/content/types";
import { db } from "@/db";
import { favorites } from "@/db/schema";
import { Link } from "@/i18n/navigation";
import { CardFace } from "@/components/tarot-card";
import { toggleFavorite } from "@/lib/actions/favorites";
import { getCurrentUser } from "@/lib/session";

export async function generateMetadata({ params }: PageProps<"/[locale]/cards/[id]">): Promise<Metadata> {
  const { locale, id } = await params;
  const card = getCard(id);
  return card ? { title: card.name[locale as Locale], description: card.upright[locale as Locale] } : {};
}

export default async function CardPage({ params }: PageProps<"/[locale]/cards/[id]">) {
  const { locale: l, id } = await params;
  const locale = l as Locale;
  const card = getCard(id);
  if (!card) notFound();
  const [t, user] = await Promise.all([getTranslations("cards"), getCurrentUser()]);

  let isFavorite = false;
  if (user) {
    const [row] = await db
      .select()
      .from(favorites)
      .where(and(eq(favorites.userId, user.id), eq(favorites.cardId, card.id)))
      .limit(1);
    isFavorite = Boolean(row);
  }

  const index = allCards.findIndex((c) => c.id === card.id);
  const prev = allCards[(index - 1 + allCards.length) % allCards.length];
  const next = allCards[(index + 1) % allCards.length];
  const suit = card.suit ? suitInfo[card.suit] : null;
  const kicker = card.arcana === "major" ? `${t("major")} · ${romanNumerals[card.number]}` : `${t("minor")} · ${suit!.name[locale]}`;

  return (
    <div className="wrap page">
      <p className="label" style={{ marginBottom: 32 }}>
        <Link href="/cards">← {t("back")}</Link>
      </p>
      <article className="card-detail">
        <div className="card-detail__art">
          <span className="cardframe">
            <CardFace card={card} locale={locale} />
          </span>
          {user ? (
            <form action={toggleFavorite}>
              <input type="hidden" name="cardId" value={card.id} />
              <button type="submit" className="btn btn--ghost btn--small btn--block fav-toggle" aria-pressed={isFavorite}>
                <svg viewBox="0 0 20 20" fill={isFavorite ? "currentColor" : "none"} stroke="currentColor" aria-hidden="true">
                  <path d="M10 2 l2.2 5.6 5.8 .4 -4.5 3.8 1.5 5.8 L10 14.4 5 17.6 6.5 11.8 2 8 l5.8 -.4z" />
                </svg>
                {isFavorite ? t("unfavorite") : t("favorite")}
              </button>
            </form>
          ) : (
            <p className="field__hint">
              <Link href={{ pathname: "/login", query: { next: `/cards/${card.id}` } }}>{t("favoriteHint")}</Link>
            </p>
          )}
        </div>

        <div className="card-detail__body">
          <div className="stack">
            <p className="label label--accent">{kicker}</p>
            <h1>{card.name[locale]}</h1>
            <ul className="keywords" aria-label={t("keywords")}>
              {card.keywords[locale].map((k) => (
                <li key={k}>{k}</li>
              ))}
            </ul>
          </div>
          <section className="meaning">
            <h2 className="label label--accent">{t("upright")}</h2>
            <p>{card.upright[locale]}</p>
          </section>
          <section className="meaning">
            <h2 className="label label--accent">{t("reversed")}</h2>
            <p>{card.reversed[locale]}</p>
          </section>
          <section className="meaning">
            <h2 className="label label--accent">{t("symbolism")}</h2>
            <p>{card.symbolism[locale]}</p>
          </section>
          {suit && (
            <section className="meaning">
              <h2 className="label label--accent">{t("element", { element: suit.element[locale] })}</h2>
              <p className="soft">{t("suitTheme", { suit: suit.name[locale], theme: suit.theme[locale] })}</p>
            </section>
          )}
          <nav className="pager">
            <Link href={`/cards/${prev.id}`} className="link">
              ← {prev.name[locale]}
            </Link>
            <Link href={`/cards/${next.id}`} className="link">
              {next.name[locale]} →
            </Link>
          </nav>
        </div>
      </article>
    </div>
  );
}
