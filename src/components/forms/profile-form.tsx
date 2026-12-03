"use client";

import { useActionState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { zodiacSigns } from "@/content/zodiac";
import { updateProfileAction, type ProfileState } from "@/lib/actions/account";

export function ProfileForm({
  name,
  email,
  birthDate,
  sign,
}: {
  name: string | null;
  email: string;
  birthDate: string | null;
  sign: string | null;
}) {
  const t = useTranslations("account");
  const locale = useLocale() as "pl" | "en";
  const [state, action, pending] = useActionState<ProfileState, FormData>(updateProfileAction, undefined);
  return (
    <form action={action} className="form">
      {state?.saved && (
        <p className="notice notice--ok" role="status">
          {t("saved")}
        </p>
      )}
      {state?.error && (
        <p className="notice notice--error" role="alert">
          {t("birthHint")}
        </p>
      )}
      <div className="field">
        <span className="label">{t("email")}</span>
        <span>{email}</span>
      </div>
      <div className="field">
        <label className="label" htmlFor="name">
          {t("name")}
        </label>
        <input className="input" id="name" name="name" maxLength={60} defaultValue={name ?? ""} autoComplete="nickname" />
      </div>
      <div className="field">
        <label className="label" htmlFor="birthDate">
          {t("birthDate")}
        </label>
        <input className="input" id="birthDate" name="birthDate" type="date" defaultValue={birthDate ?? ""} max={new Date().toISOString().slice(0, 10)} />
        <span className="field__hint">{t("birthHint")}</span>
      </div>
      <div className="field">
        <label className="label" htmlFor="sign">
          {t("sign")}
        </label>
        <select className="select input" id="sign" name="sign" defaultValue={sign ?? ""}>
          <option value="">{t("signAuto")}</option>
          {zodiacSigns.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name[locale]}
            </option>
          ))}
        </select>
      </div>
      <button type="submit" className="btn" disabled={pending} style={{ alignSelf: "flex-start" }}>
        {t("save")}
      </button>
    </form>
  );
}
