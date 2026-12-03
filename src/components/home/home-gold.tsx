import { getTranslations } from "next-intl/server";
import { getCard, majorArcana } from "@/content/cards";
import type { Locale } from "@/content/types";
import { Link } from "@/i18n/navigation";
import { CardBack, CardFace } from "../tarot-card";

const stars: [number, number, number][] = [
  [6, 14, 1.2], [18, 4, 0.8], [30, 22, 1], [88, 8, 1.4], [96, 30, 0.8], [76, 2, 0.9],
  [4, 62, 0.9], [12, 88, 1.3], [92, 74, 1], [84, 94, 0.8], [52, 98, 1], [62, 3, 0.7],
];

export async function HomeGold({ locale, signedIn }: { locale: Locale; signedIn: boolean }) {
  const t = await getTranslations("home");
  const soon = t("soonItems").split("|");
  return (
    <>
      <section className="wrap hero-gold">
        <div className="hero-gold__text">
          <p className="label label--accent">✦ {t("eyebrow")} ✦</p>
          <h1>{t("title")}</h1>
          <p className="lead">{signedIn ? t("leadSignedIn") : t("lead")}</p>
          <div className="hero-gold__actions">
            <Link href={signedIn ? "/tarot" : "/register"} className="btn">
              {signedIn ? t("ctaUser") : t("ctaGuest")}
            </Link>
            <Link href="/cards" className="btn btn--ghost">
              {t("browseCards")}
            </Link>
          </div>
        </div>
        <div className="hero-gold__fan" aria-hidden="true">
          <svg className="hero-gold__stars" viewBox="0 0 100 100" preserveAspectRatio="none">
            {stars.map(([x, y, r], i) => (
              <circle key={i} cx={x} cy={y} r={r * 0.35} fill="currentColor" />
            ))}
          </svg>
          <span className="cardframe">
            <CardFace card={getCard("the-moon")!} locale={locale} />
          </span>
          <span className="cardframe">
            <CardFace card={getCard("the-star")!} locale={locale} />
          </span>
          <span className="cardframe">
            <CardBack />
          </span>
        </div>
      </section>

      <section className="wrap gates" aria-labelledby="gates-title">
        <h2 id="gates-title">{t("servicesTitle")}</h2>
        <div className="gates__grid">
          <Link href="/tarot" className="gate">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
              <rect x="8" y="4" width="24" height="32" rx="2" />
              <path d="M20 12l3 8-3 8-3-8z" />
            </svg>
            <h3>{t("tarotTitle")}</h3>
            <p>{t("tarotText")}</p>
          </Link>
          <Link href="/crystal-ball" className="gate">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
              <circle cx="20" cy="18" r="13" />
              <path d="M10 34h20M13 30h14" />
              <path d="M14 14a7 7 0 0 1 6-5" />
            </svg>
            <h3>{t("ballTitle")}</h3>
            <p>{t("ballText")}</p>
          </Link>
          <Link href="/horoscope" className="gate">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
              <circle cx="20" cy="20" r="16" />
              <circle cx="20" cy="20" r="9" />
              <path d="M20 4v7M20 29v7M4 20h7M29 20h7" />
            </svg>
            <h3>{t("horoscopeTitle")}</h3>
            <p>{t("horoscopeText")}</p>
          </Link>
        </div>
      </section>

      <section className="wrap">
        <div className="band">
          <div className="band__text">
            <p className="label label--accent">{t("openLabel")}</p>
            <h2>{t("cardsTitle")}</h2>
            <p className="soft">{t("cardsText")}</p>
            <Link href="/cards" className="link">
              {t("cardsLink")} →
            </Link>
          </div>
          <div className="band__cards">
            {majorArcana.slice(0, 4).map((card) => (
              <Link key={card.id} href={`/cards/${card.id}`} className="cardframe" aria-label={card.name[locale]}>
                <CardFace card={card} locale={locale} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap soon">
        <p className="label">{t("soon")}</p>
        <div className="soon__items">
          {soon.flatMap((item, i) => (i === 0 ? [<span key={item}>{item}</span>] : [<span key={`s${i}`} aria-hidden="true">✦</span>, <span key={item}>{item}</span>]))}
        </div>
      </section>
    </>
  );
}
