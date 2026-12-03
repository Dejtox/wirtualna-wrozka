"use client";

import { useActionState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { loginAction, registerAction, type AuthState } from "@/lib/actions/auth";

export function AuthForm({ mode, next }: { mode: "login" | "register"; next?: string }) {
  const t = useTranslations("auth");
  const locale = useLocale();
  const [state, action, pending] = useActionState<AuthState, FormData>(
    mode === "login" ? loginAction : registerAction,
    undefined,
  );

  return (
    <form action={action} className="form" noValidate>
      <input type="hidden" name="locale" value={locale} />
      {next && <input type="hidden" name="next" value={next} />}
      {state?.error && (
        <p className="notice notice--error" role="alert">
          {t(state.error)}
        </p>
      )}
      {mode === "register" && (
        <div className="field">
          <label className="label" htmlFor="name">
            {t("name")}
          </label>
          <input className="input" id="name" name="name" autoComplete="nickname" maxLength={60} defaultValue={state?.name} key={`n-${state?.name}`} />
        </div>
      )}
      <div className="field">
        <label className="label" htmlFor="email">
          {t("email")}
        </label>
        <input className="input" id="email" name="email" type="email" autoComplete="email" required defaultValue={state?.email} key={`e-${state?.email}`} />
      </div>
      <div className="field">
        <label className="label" htmlFor="password">
          {t("password")}
        </label>
        <input
          className="input"
          id="password"
          name="password"
          type="password"
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          minLength={mode === "register" ? 8 : undefined}
          required
        />
        {mode === "register" && <span className="field__hint">{t("passwordHint")}</span>}
      </div>
      <button type="submit" className="btn btn--block" disabled={pending}>
        {mode === "login" ? t("submitLogin") : t("submitRegister")}
      </button>
      {mode === "register" && <p className="field__hint">{t("consent")}</p>}
    </form>
  );
}
