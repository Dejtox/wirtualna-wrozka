import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getFormatter, getTranslations } from "next-intl/server";
import { SignGrid } from "@/components/sign-grid";
import { CardFace } from "@/components/tarot-card";
import { getCard } from "@/content/cards";
import type { Locale } from "@/content/types";
import { elementNames, getSign } from "@/content/zodiac";
import { Link } from "@/i18n/navigation";
import { setSignAction } from "@/lib/actions/account";
import { todayIso } from "@/lib/dates";
import { getDailyHoroscope } from "@/lib/horoscope";
import { requireUser } from "@/lib/session";

export async function generateMetadata({ params }: PageProps<"/[locale]/horoscope/[sign]">): Promise<Metadata> {
  const { locale, sign } = await params;
  const s = getSign(sign);
  const t = await getTranslations({ locale, namespace: "horoscope" });
  return { title: s ? `${s.name[locale as Locale]} · ${t("title")}` : t("title") };
}

export default async function SignPage({ params }: PageProps<"/[locale]/horoscope/[sign]">) {
  const { locale: l, sign: signId } = await params;
  const locale = l as Locale;
  const sign = getSign(signId);
  if (!sign) notFound();
  const user = await requireUser(locale, `/horoscope/${signId}`);
  const day = todayIso();
  const [t, format, h] = await Promise.all([getTranslations("horoscope"), getFormatter(), getDailyHoroscope(sign.id, day, locale)]);
  const card = getCard(h.cardId)!;
  const date = format.dateTime(new Date(`${day}T12:00:00`), { day: "numeric", month: "long", year: "numeric" });

  return (
    <div className="wrap page">
      <header className="page-head">
        <p className="label label--accent">
          {t("today", { date })} · {t("element")}: {elementNames[sign.element][locale]}
        </p>
        <h1>
          <span aria-hidden="true" style={{ fontFamily: "serif", marginRight: "0.3em" }}>
            {sign.glyph}&#xFE0E;
          </span>
          {sign.name[locale]}
        </h1>
      </header>

      <div className="horo">
        <div className="horo__main">
          <section className="horo__section">
            <h2 className="label label--accent">{t("general")}</h2>
            <p className="horo__general">{h.general}</p>
          </section>
          <section className="horo__section">
            <h2 className="label label--accent">{t("love")}</h2>
            <p>{h.love}</p>
          </section>
          <section className="horo__section">
            <h2 className="label label--accent">{t("work")}</h2>
            <p>{h.work}</p>
          </section>
          <section className="horo__section">
            <h2 className="label label--accent">{t("advice")}</h2>
            <p>{h.advice}</p>
            <p className="label" style={{ marginTop: 8 }}>
              {t("lucky", { number: h.luckyNumber, color: h.luckyColor })}
            </p>
          </section>
          {user.zodiacSign === sign.id ? (
            <p className="label label--accent">✓ {t("signSaved")}</p>
          ) : (
            <form action={setSignAction}>
              <input type="hidden" name="sign" value={sign.id} />
              <button type="submit" className="btn btn--ghost btn--small">
                {t("setSign")}
              </button>
            </form>
          )}
        </div>
        <aside className="horo__aside">
          <p className="label">{t("card")}</p>
          <Link href={`/cards/${card.id}`}>
            <span className="cardframe">
              <CardFace card={card} locale={locale} />
            </span>
            <span>{card.name[locale]}</span>
          </Link>
        </aside>
      </div>

      <hr className="divider" />
      <h2 className="label" style={{ marginBottom: 20 }}>
        {t("otherSigns")}
      </h2>
      <SignGrid locale={locale} current={sign.id} mine={user.zodiacSign} />
    </div>
  );
}
