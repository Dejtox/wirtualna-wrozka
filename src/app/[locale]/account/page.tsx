import { desc, eq } from "drizzle-orm";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ProfileForm } from "@/components/forms/profile-form";
import { Quota } from "@/components/quota";
import { CardFace } from "@/components/tarot-card";
import { getCard } from "@/content/cards";
import type { Locale } from "@/content/types";
import { db } from "@/db";
import { favorites } from "@/db/schema";
import { Link } from "@/i18n/navigation";
import { deleteAccountAction } from "@/lib/actions/account";
import { logoutAction } from "@/lib/actions/auth";
import { quota } from "@/lib/limits";
import { requireUser } from "@/lib/session";

export async function generateMetadata({ params }: PageProps<"/[locale]/account">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "account" });
  return { title: t("title") };
}

export default async function AccountPage({ params, searchParams }: PageProps<"/[locale]/account">) {
  const { locale: l } = await params;
  const locale = l as Locale;
  const { error } = await searchParams;
  const user = await requireUser(locale, "/account");
  const [t, tn, q, favs] = await Promise.all([
    getTranslations("account"),
    getTranslations("nav"),
    quota(user.id),
    db.select().from(favorites).where(eq(favorites.userId, user.id)).orderBy(desc(favorites.createdAt)),
  ]);

  return (
    <div className="wrap page">
      <header className="page-head">
        <h1>{t("title")}</h1>
        <p className="soft">{user.name || user.email}</p>
      </header>
      <div className="account">
        <div>
          <section className="panel stack" aria-labelledby="profile-h">
            <h2 id="profile-h">{t("profile")}</h2>
            <ProfileForm name={user.name} email={user.email} birthDate={user.birthDate} sign={user.zodiacSign} />
          </section>
          <section className="panel stack" aria-labelledby="danger-h">
            <h2 id="danger-h" style={{ color: "var(--danger)" }}>
              {t("danger")}
            </h2>
            <p className="soft">{t("dangerText")}</p>
            {error === "confirm" && (
              <p className="notice notice--error" role="alert">
                {t("deleteLabel")}
              </p>
            )}
            <form action={deleteAccountAction} className="form">
              <input type="hidden" name="locale" value={locale} />
              <div className="field">
                <label className="label" htmlFor="confirm">
                  {t("deleteLabel")}
                </label>
                <input className="input" id="confirm" name="confirm" autoComplete="off" placeholder={t("deleteWord")} />
              </div>
              <button type="submit" className="btn btn--danger" style={{ alignSelf: "flex-start" }}>
                {t("delete")}
              </button>
            </form>
          </section>
        </div>
        <div>
          <section className="stack" aria-labelledby="today-h">
            <h2 id="today-h" className="label label--accent">
              {t("stats")}
            </h2>
            <Quota used={q.used} limit={q.limit} />
            <div className="row">
              <Link href="/journal" className="link">
                {tn("journal")} →
              </Link>
            </div>
          </section>
          <section className="stack" aria-labelledby="fav-h">
            <h2 id="fav-h" className="label label--accent">
              {t("favorites")}
            </h2>
            {favs.length === 0 ? (
              <p className="soft">{t("noFavorites")}</p>
            ) : (
              <div className="fav-grid">
                {favs.map((f) => {
                  const card = getCard(f.cardId);
                  return card ? (
                    <Link key={f.cardId} href={`/cards/${card.id}`} title={card.name[locale]}>
                      <CardFace card={card} locale={locale} />
                    </Link>
                  ) : null;
                })}
              </div>
            )}
          </section>
          <form action={logoutAction}>
            <input type="hidden" name="locale" value={locale} />
            <button type="submit" className="btn btn--ghost">
              {tn("logout")}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
