import { getTranslations } from "next-intl/server";
import { getCard, majorArcana, romanNumerals } from "@/content/cards";
import type { Locale } from "@/content/types";
import { Link } from "@/i18n/navigation";
import { CardFace } from "../tarot-card";

export async function HomeInk({ locale, signedIn }: { locale: Locale; signedIn: boolean }) {
  const t = await getTranslations("home");
  const soon = t("soonItems").split("|");
  return (
    <div className="wrap">
      <section className="hero-ink">
        <h1>
          {t("inkTitle1")}
          <br />
          <em>{t("inkTitle2")}</em>
          <br />
          {t("inkTitle3")}
        </h1>
        <div className="hero-ink__side">
          <CardFace card={getCard("the-sun")!} locale={locale} />
          <p>{signedIn ? t("leadSignedIn") : t("inkLead")}</p>
          <Link href={signedIn ? "/tarot" : "/register"} className="btn" style={{ alignSelf: "flex-start" }}>
            {signedIn ? t("ctaUser") : t("ctaGuestShort")} →
          </Link>
        </div>
      </section>

      <section className="columns-ink">
        <Link href="/tarot">
          <span className="label">01</span>
          <span className="columns-ink__title">{t("tarotTitle")}</span>
          <span className="columns-ink__text">{t("tarotInk")}</span>
        </Link>
        <Link href="/crystal-ball">
          <span className="label">02</span>
          <span className="columns-ink__title">{t("ballTitle")}</span>
          <span className="columns-ink__text">{t("ballInk")}</span>
        </Link>
        <Link href="/horoscope">
          <span className="label">03</span>
          <span className="columns-ink__title">{t("horoscopeTitle")}</span>
          <span className="columns-ink__text">{t("horoscopeInk")}</span>
        </Link>
      </section>

      <section className="index-ink">
        <div className="index-ink__head">
          <span className="label">{t("inkOpenLabel")}</span>
          <h2>{t("cardsTitle")}</h2>
          <Link href="/cards" className="link">
            {t("cardsLink")}
          </Link>
        </div>
        <ol className="rowlist index-ink__list">
          {majorArcana.slice(0, 5).map((card) => (
            <li key={card.id}>
              <Link href={`/cards/${card.id}`}>
                <span className="rowlist__name">{card.name[locale]}</span>
                <span className="rowlist__meta">
                  {romanNumerals[card.number]} · {card.keywords[locale].slice(0, 2).join(", ")}
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="soon-ink">
        <span>{t("soon")} —</span>
        {soon.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </section>
    </div>
  );
}
