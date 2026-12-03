"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { useTranslations } from "next-intl";

type Theme = "gold" | "ink";

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  const path = process.env.NEXT_PUBLIC_BASE_PATH || "/";
  document.cookie = `ww-theme=${theme}; path=${path}; max-age=31536000; samesite=lax`;
}

export function ThemeToggle({ current }: { current: Theme }) {
  const t = useTranslations("theme");
  const router = useRouter();
  const [, startTransition] = useTransition();

  function choose(theme: Theme) {
    if (theme === current) return;
    applyTheme(theme);
    // Some pages use a different layout per theme, so re-render on the server too
    startTransition(() => router.refresh());
  }

  return (
    <div className="theme-toggle" role="group" aria-label={t("label")}>
      {(["gold", "ink"] as const).map((theme) => (
        <button
          key={theme}
          type="button"
          aria-pressed={current === theme}
          title={t("switchTo", { name: t(theme) })}
          onClick={() => choose(theme)}
        >
          {t(theme)}
        </button>
      ))}
    </div>
  );
}
