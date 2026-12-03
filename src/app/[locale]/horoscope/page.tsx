import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { SignGrid } from "@/components/sign-grid";
import type { Locale } from "@/content/types";
import { requireUser } from "@/lib/session";
import { getTheme } from "@/lib/theme";

export async function generateMetadata({ params }: PageProps<"/[locale]/horoscope">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "horoscope" });
  return { title: t("title") };
}

export default async function HoroscopePage({ params }: PageProps<"/[locale]/horoscope">) {
  const { locale } = await params;
  const user = await requireUser(locale, "/horoscope");
  const [t, theme] = await Promise.all([getTranslations("horoscope"), getTheme()]);
  return (
    <div className="wrap page">
      <header className={`page-head ${theme === "gold" ? "page-head--center" : ""}`}>
        <p className="ornament" aria-hidden="true">✦ ✦ ✦</p>
        <h1>{t("title")}</h1>
        <p className="lead">{t("lead")}</p>
      </header>
      <h2 className="sr-only">{t("pickSign")}</h2>
      <SignGrid locale={locale as Locale} mine={user.zodiacSign} />
    </div>
  );
}
