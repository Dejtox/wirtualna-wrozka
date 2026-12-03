import { and, eq } from "drizzle-orm";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { CardBack } from "@/components/tarot-card";
import { QuestionForm } from "@/components/forms/question-form";
import { Quota } from "@/components/quota";
import { db } from "@/db";
import { readings } from "@/db/schema";
import { Link } from "@/i18n/navigation";
import { drawDayCardAction, drawThreeAction } from "@/lib/actions/readings";
import { todayIso } from "@/lib/dates";
import { quota } from "@/lib/limits";
import { requireUser } from "@/lib/session";
import { getTheme } from "@/lib/theme";

export async function generateMetadata({ params }: PageProps<"/[locale]/tarot">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "tarot" });
  return { title: t("title") };
}

export default async function TarotPage({ params }: PageProps<"/[locale]/tarot">) {
  const { locale } = await params;
  const user = await requireUser(locale, "/tarot");
  const [t, tl, theme, q] = await Promise.all([getTranslations("tarot"), getTranslations("limit"), getTheme(), quota(user.id)]);
  const [day] = await db
    .select({ id: readings.id })
    .from(readings)
    .where(and(eq(readings.userId, user.id), eq(readings.day, todayIso()), eq(readings.kind, "tarot_day")))
    .limit(1);

  return (
    <div className="wrap page">
      <header className={`page-head ${theme === "gold" ? "page-head--center" : ""}`}>
        <p className="ornament" aria-hidden="true">✦ ✦ ✦</p>
        <h1>{t("title")}</h1>
        <p className="lead">{t("lead")}</p>
      </header>

      <div className="choice-grid">
        <section className={`choice ${theme === "gold" ? "panel" : ""}`} aria-labelledby="day-title">
          <div className="choice__cards" aria-hidden="true">
            <span className="cardframe">
              <CardBack />
            </span>
          </div>
          <h2 id="day-title">{t("dayTitle")}</h2>
          <p className="soft">{day ? t("dayDone") : t("dayText")}</p>
          {day ? (
            <Link href={`/readings/${day.id}`} className="btn btn--ghost" style={{ alignSelf: "flex-start" }}>
              {t("dayShow")}
            </Link>
          ) : (
            <form action={drawDayCardAction}>
              <input type="hidden" name="locale" value={locale} />
              <button type="submit" className="btn">
                {t("dayCta")}
              </button>
            </form>
          )}
        </section>

        <section className={`choice ${theme === "gold" ? "panel" : ""}`} aria-labelledby="three-title">
          <div className="choice__cards" aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <span key={i} className="cardframe">
                <CardBack />
              </span>
            ))}
          </div>
          <h2 id="three-title">{t("threeTitle")}</h2>
          <p className="soft">{t("threeText")}</p>
          <Quota used={q.used} limit={q.limit} />
          <QuestionForm action={drawThreeAction} ns="tarot" disabled={q.left <= 0} limit={q.limit} />
          {q.left <= 0 && <p className="notice">{tl("reached", { limit: q.limit })}</p>}
          <p className="field__hint">{tl("note")}</p>
        </section>
      </div>
    </div>
  );
}
