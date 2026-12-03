"use client";

import { useActionState } from "react";
import { useLocale, useTranslations } from "next-intl";
import type { ReadingState } from "@/lib/actions/readings";

export function QuestionForm({
  action,
  ns,
  required = false,
  disabled = false,
  limit,
}: {
  action: (prev: ReadingState, formData: FormData) => Promise<ReadingState>;
  ns: "tarot" | "ball";
  required?: boolean;
  disabled?: boolean;
  limit: number;
}) {
  const t = useTranslations(ns);
  const tl = useTranslations("limit");
  const tb = useTranslations("ball");
  const locale = useLocale();
  const [state, formAction, pending] = useActionState<ReadingState, FormData>(action, undefined);
  const cta = ns === "tarot" ? t("threeCta") : t("cta");
  const busy = ns === "tarot" ? t("drawing") : t("asking");

  return (
    <form action={formAction} className="form">
      <input type="hidden" name="locale" value={locale} />
      {state?.error === "limit" && (
        <p className="notice notice--error" role="alert">
          {tl("reached", { limit })}
        </p>
      )}
      {state?.error === "question" && (
        <p className="notice notice--error" role="alert">
          {tb("questionRequired")}
        </p>
      )}
      <div className="field">
        <label className="label" htmlFor={`q-${ns}`}>
          {t("questionLabel")}
        </label>
        <input
          className="input"
          id={`q-${ns}`}
          name="question"
          maxLength={240}
          placeholder={t("questionPlaceholder")}
          required={required}
          autoComplete="off"
        />
      </div>
      <button type="submit" className="btn" disabled={pending || disabled} style={{ alignSelf: "flex-start" }}>
        {pending ? busy : cta}
      </button>
    </form>
  );
}
