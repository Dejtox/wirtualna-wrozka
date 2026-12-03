import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export async function SiteFooter() {
  const t = await getTranslations("footer");
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__inner">
        <span>{t("disclaimer")}</span>
        <nav aria-label="Footer">
          <Link href="/terms">{t("terms")}</Link>
          <Link href="/privacy">{t("privacy")}</Link>
        </nav>
      </div>
    </footer>
  );
}
