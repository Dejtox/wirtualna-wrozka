import { and, desc, eq } from "drizzle-orm";
import type { Metadata } from "next";
import { getFormatter, getTranslations } from "next-intl/server";
import { CardFace } from "@/components/tarot-card";
import { ballAnswers } from "@/content/crystal-ball";
import type { Locale } from "@/content/types";
import { db } from "@/db";
import { readings } from "@/db/schema";
import { Link } from "@/i18n/navigation";
import { resolveCard } from "@/lib/divination/tarot";
import type { BallResult, TarotResult } from "@/lib/readings";
import { requireUser } from "@/lib/session";
import { getTheme } from "@/lib/theme";

const kinds = ["tarot_day", "tarot_three", "crystal_ball"] as const;
const PAGE = 30;

export async function generateMetadata({ params }: PageProps<"/[locale]/journal">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "readings" });
  return { title: t("title") };
}

export default async function JournalPage({ params, searchParams }: PageProps<"/[locale]/journal">) {
  const { locale: l } = await params;
  const locale = l as Locale;
  const sp = await searchParams;
  const kind = kinds.find((k) => k === sp.kind);
  const page = Math.max(1, Number(sp.page) || 1);
  const user = await requireUser(locale, "/journal");
  const [t, theme, format] = await Promise.all([getTranslations("readings"), getTheme(), getFormatter()]);

  const rows = await db
    .select()
    .from(readings)
    .where(kind ? and(eq(readings.userId, user.id), eq(readings.kind, kind)) : eq(readings.userId, user.id))
    .orderBy(desc(readings.createdAt))
    .limit(PAGE + 1)
    .offset((page - 1) * PAGE);
  const hasMore = rows.length > PAGE;

  return (
    <div className="wrap page">
      <header className={`page-head ${theme === "gold" ? "page-head--center" : ""}`}>
        <p className="ornament" aria-hidden="true">✦ ✦ ✦</p>
        <h1>{t("title")}</h1>
        <p className="lead">{t("lead")}</p>
      </header>

      <nav className="filters" aria-label={t("title")} style={theme === "gold" ? { justifyContent: "center" } : undefined}>
        <Link href="/journal" aria-current={!kind ? "page" : undefined}>
          {t("filterAll")}
        </Link>
        {kinds.map((k) => (
          <Link key={k} href={{ pathname: "/journal", query: { kind: k } }} aria-current={kind === k ? "page" : undefined}>
            {t(`kind_${k}`)}
          </Link>
        ))}
      </nav>

      {rows.length === 0 ? (
        <div className="stack center" style={{ alignItems: "center", padding: "48px 0" }}>
          <p className="soft">{t("empty")}</p>
          <Link href="/tarot" className="btn">
            {t("kind_tarot_day")}
          </Link>
        </div>
      ) : (
        <ul className="journal">
          {rows.slice(0, PAGE).map((r) => {
            const isBall = r.kind === "crystal_ball";
            const result = r.result as TarotResult | BallResult;
            return (
              <li key={r.id}>
                <Link href={`/readings/${r.id}`}>
                  <span className="label">
                    {format.dateTime(r.createdAt, { day: "numeric", month: "short", year: "numeric" })}
                    <br />
                    {t(`kind_${r.kind}` as "kind_tarot_day")}
                  </span>
                  <span className="stack" style={{ ["--gap" as string]: "4px", minWidth: 0 }}>
                    <span className="journal__q">
                      {r.question ? `„${r.question}”` : t("noQuestion")}
                    </span>
                    <span className="soft" style={{ fontSize: 17 }}>
                      {isBall
                        ? ballAnswers[(result as BallResult).answer].text[locale]
                        : (result as TarotResult).cards.map((c) => resolveCard(c).name[locale]).join(" · ")}
                      {r.note ? " · ✎" : ""}
                    </span>
                  </span>
                  <span className="journal__thumbs" aria-hidden="true">
                    {!isBall &&
                      (result as TarotResult).cards.map((c, i) => (
                        <CardFace key={i} card={resolveCard(c)} locale={locale} reversed={c.reversed} />
                      ))}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}

      {(page > 1 || hasMore) && (
        <nav className="pager" style={{ marginTop: 24, borderTop: 0 }}>
          {page > 1 ? (
            <Link href={{ pathname: "/journal", query: { ...(kind ? { kind } : {}), page: page - 1 } }} className="link">
              ←
            </Link>
          ) : (
            <span />
          )}
          {hasMore && (
            <Link href={{ pathname: "/journal", query: { ...(kind ? { kind } : {}), page: page + 1 } }} className="link">
              →
            </Link>
          )}
        </nav>
      )}
    </div>
  );
}
