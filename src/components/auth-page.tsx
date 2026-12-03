import { getLocale, getTranslations } from "next-intl/server";
import { googleEnabled } from "@/auth";
import { Link } from "@/i18n/navigation";
import { googleAction } from "@/lib/actions/auth";
import { AuthForm } from "./forms/auth-form";

export async function AuthPage({ mode, next }: { mode: "login" | "register"; next?: string }) {
  const t = await getTranslations("auth");
  const locale = await getLocale();
  const other = mode === "login" ? "/register" : "/login";
  return (
    <div className="wrap page">
      <div className="auth">
        <header className="stack">
          <p className="ornament" aria-hidden="true">✦ ✦ ✦</p>
          <h1>{mode === "login" ? t("loginTitle") : t("registerTitle")}</h1>
          <p className="soft">{mode === "login" ? t("loginLead") : t("registerLead")}</p>
        </header>
        <div className="panel">
          {googleEnabled && (
            <>
              <form action={googleAction}>
                <input type="hidden" name="locale" value={locale} />
                {next && <input type="hidden" name="next" value={next} />}
                <button type="submit" className="btn btn--ghost btn--block">
                  {t("google")}
                </button>
              </form>
              <p className="or label">{t("or")}</p>
            </>
          )}
          <AuthForm mode={mode} next={next} />
        </div>
        <p className="soft">
          {mode === "login" ? t("noAccount") : t("haveAccount")}{" "}
          <Link href={{ pathname: other, query: next ? { next } : {} }}>
            {mode === "login" ? t("submitRegister") : t("submitLogin")}
          </Link>
        </p>
        <p className="field__hint">{t("guestNote")}</p>
      </div>
    </div>
  );
}
