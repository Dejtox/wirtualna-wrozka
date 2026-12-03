import { getTranslations } from "next-intl/server";

export async function Quota({ used, limit }: { used: number; limit: number }) {
  const t = await getTranslations("limit");
  const left = Math.max(0, limit - used);
  return (
    <div className="stack" style={{ ["--gap" as string]: "6px" }}>
      <p className="quota label">
        <span className="quota__dots" aria-hidden="true">
          {Array.from({ length: limit }, (_, i) => (
            <span key={i} className={i < used ? "is-used" : ""} />
          ))}
        </span>
        <span>{t("left", { left, limit })}</span>
      </p>
    </div>
  );
}
