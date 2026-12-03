"use client";

import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export function LocaleSwitch() {
  const locale = useLocale();
  const pathname = usePathname();
  const search = useSearchParams();
  const t = useTranslations("locale");
  const query = Object.fromEntries(search.entries());

  return (
    <nav className="switch" aria-label={t("label")}>
      {routing.locales.map((l, i) => (
        <span key={l} style={{ display: "contents" }}>
          {i > 0 && <span className="switch__sep" aria-hidden="true">/</span>}
          <Link href={{ pathname, query }} locale={l} aria-current={l === locale} lang={l} title={t(l)}>
            {l.toUpperCase()}
          </Link>
        </span>
      ))}
    </nav>
  );
}
