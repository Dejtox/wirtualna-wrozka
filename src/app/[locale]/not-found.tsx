import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("notFound");
  return (
    <div className="wrap page">
      <div className="stack" style={{ alignItems: "flex-start", maxWidth: 640 }}>
        <p className="label label--accent">404</p>
        <h1>{t("title")}</h1>
        <p className="soft">{t("text")}</p>
        <Link href="/" className="btn btn--ghost">
          {t("home")}
        </Link>
      </div>
    </div>
  );
}
