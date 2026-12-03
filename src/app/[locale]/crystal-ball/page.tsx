import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { CrystalBall } from "@/components/crystal-ball";
import { QuestionForm } from "@/components/forms/question-form";
import { Quota } from "@/components/quota";
import { askBallAction } from "@/lib/actions/readings";
import { quota } from "@/lib/limits";
import { requireUser } from "@/lib/session";
import { getTheme } from "@/lib/theme";

export async function generateMetadata({ params }: PageProps<"/[locale]/crystal-ball">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "ball" });
  return { title: t("title") };
}

export default async function CrystalBallPage({ params }: PageProps<"/[locale]/crystal-ball">) {
  const { locale } = await params;
  const user = await requireUser(locale, "/crystal-ball");
  const [t, tl, theme, q] = await Promise.all([getTranslations("ball"), getTranslations("limit"), getTheme(), quota(user.id)]);
  return (
    <div className="wrap page">
      <header className={`page-head ${theme === "gold" ? "page-head--center" : ""}`}>
        <p className="ornament" aria-hidden="true">✦ ✦ ✦</p>
        <h1>{t("title")}</h1>
        <p className="lead">{t("lead")}</p>
      </header>
      <div className="ball-stage">
        <CrystalBall />
        <div className="ball-form stack" style={{ ["--gap" as string]: "20px" }}>
          <Quota used={q.used} limit={q.limit} />
          <QuestionForm action={askBallAction} ns="ball" required disabled={q.left <= 0} limit={q.limit} />
          {q.left <= 0 && <p className="notice">{tl("reached", { limit: q.limit })}</p>}
        </div>
      </div>
    </div>
  );
}
