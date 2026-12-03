import { getLocale, getTranslations } from "next-intl/server";
import { Suspense } from "react";
import { Link } from "@/i18n/navigation";
import type { User } from "@/db/schema";
import type { Theme } from "@/lib/theme";
import { LocaleSwitch } from "./locale-switch";
import { MoonMark } from "./logo";
import { NavLinks } from "./nav-links";
import { ThemeToggle } from "./theme-toggle";

export async function SiteHeader({ user, theme }: { user: User | null; theme: Theme }) {
  const t = await getTranslations("nav");
  const locale = await getLocale();
  const items = [
    { href: "/tarot", label: t("tarot") },
    { href: "/crystal-ball", label: theme === "ink" ? t("ballShort") : t("ball") },
    { href: "/horoscope", label: t("horoscope") },
    { href: "/cards", label: theme === "ink" ? t("cardsShort") : t("cards") },
  ];
  if (user) items.push({ href: "/journal", label: t("journal") });
  const initial = (user?.name || user?.email || "?").trim().charAt(0);

  const prefs = (
    <>
      <Suspense fallback={null}>
        <LocaleSwitch />
      </Suspense>
      <ThemeToggle current={theme} />
    </>
  );

  return (
    <header className="site-header">
      {theme === "gold" && (
        <div className="topbar">
          <div className="wrap topbar__inner">{prefs}</div>
        </div>
      )}
      <div className="wrap site-header__inner">
        <Link href="/" className="brand">
          {theme === "gold" && <MoonMark />}
          <span>{locale === "en" ? "Virtual Fortune Teller" : "Wirtualna Wróżka"}</span>
          {theme === "ink" && <span aria-hidden="true">⁂</span>}
        </Link>
        <NavLinks items={items} label={t("main")} />
        <div className="header-tools">
          {theme === "ink" && prefs}
          {user ? (
            <Link href="/account" className="avatar" title={t("account")} aria-label={t("account")}>
              {initial}
            </Link>
          ) : (
            <Link href="/login" className="btn btn--ghost btn--small">
              {t("login")}
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
