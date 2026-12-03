import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getFormatter, getTranslations } from "next-intl/server";
import { BallAnswer } from "@/components/crystal-ball";
import { ConfirmSubmit } from "@/components/forms/confirm-submit";
import { NoteForm } from "@/components/forms/note-form";
import { SpreadReveal } from "@/components/spread-reveal";
import { CardBack, CardFace } from "@/components/tarot-card";
import { ballAnswers } from "@/content/crystal-ball";
import type { Locale } from "@/content/types";
import { Link } from "@/i18n/navigation";
import { deleteReadingAction } from "@/lib/actions/readings";
import { closing } from "@/lib/divination/interpretation";
import { cardMeaning, resolveCard, spreads } from "@/lib/divination/tarot";
import { getOwnReading, type BallResult, type TarotResult } from "@/lib/readings";
import { requireUser } from "@/lib/session";
import { getTheme } from "@/lib/theme";

export async function generateMetadata({ params }: PageProps<"/[locale]/readings/[id]">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "readings" });
  return { title: t("interpretation") };
}

export default async function ReadingPage({ params, searchParams }: PageProps<"/[locale]/readings/[id]">) {
  const { locale: l, id } = await params;
  const locale = l as Locale;
  const fresh = (await searchParams).fresh === "1";
  const user = await requireUser(locale, `/readings/${id}`);
  const reading = await getOwnReading(user.id, id);
  if (!reading) notFound();
  const [t, tt, tb, theme, format] = await Promise.all([
    getTranslations("readings"),
    getTranslations("tarot"),
    getTranslations("ball"),
    getTheme(),
    getFormatter(),
  ]);
  const date = format.dateTime(reading.createdAt, { dateStyle: "long", timeStyle: "short" });
  const kindLabel = t(`kind_${reading.kind}` as "kind_tarot_day");

  let body: React.ReactNode;
  if (reading.kind === "crystal_ball") {
    const result = reading.result as BallResult;
    body = <BallAnswer answer={ballAnswers[result.answer].text[locale]} fresh={fresh} label={tb("answerLabel")} />;
  } else {
    const result = reading.result as TarotResult;
    const spread = spreads[result.spread];
    // AI text is stored as written; template text is rebuilt so it follows the page language
    const slots = result.cards.map((drawn, i) => {
      const card = resolveCard(drawn);
      return {
        label: spread.positions[i].label[locale],
        title: `${card.name[locale]}${drawn.reversed ? ` (${tt("reversedShort")})` : ""}`,
        body: result.source === "ai" ? result.sections[i].text : cardMeaning(drawn, locale),
        face: <CardFace card={card} locale={locale} reversed={drawn.reversed} />,
        link: (
          <Link href={`/cards/${card.id}`} className="link">
            {tt("cardInfo")} →
          </Link>
        ),
      };
    });
    body = (
      <SpreadReveal
        slots={slots}
        back={<CardBack />}
        hidden={fresh}
        summary={result.source === "ai" ? result.summary : closing[result.spread][locale]}
      />
    );
  }

  return (
    <div className="wrap page">
      <header className={`page-head ${theme === "gold" ? "page-head--center" : ""}`}>
        <p className="label label--accent">
          {kindLabel} · {t("drawnAt", { date })}
        </p>
        {reading.question ? <h1 className="question-quote">„{reading.question}”</h1> : <h1>{kindLabel}</h1>}
      </header>

      {body}

      <NoteForm id={reading.id} note={reading.note} />

      <div className="note-form actions" style={{ marginTop: 32, justifyContent: "space-between" }}>
        <Link href="/journal" className="link">
          ← {t("back")}
        </Link>
        <form action={deleteReadingAction}>
          <input type="hidden" name="id" value={reading.id} />
          <input type="hidden" name="locale" value={locale} />
          <ConfirmSubmit label={t("delete")} confirm={t("deleteConfirm")} className="textbtn label" />
        </form>
      </div>
      <p className="note-form field__hint" style={{ marginTop: 24 }}>
        {t("disclaimer")}
      </p>
    </div>
  );
}
