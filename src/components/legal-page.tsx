import { privacy, terms } from "@/content/legal";
import type { Locale } from "@/content/types";

export function LegalPage({ doc, locale }: { doc: "terms" | "privacy"; locale: Locale }) {
  const d = (doc === "terms" ? terms : privacy)[locale];
  return (
    <div className="wrap page">
      <header className="page-head">
        <h1>{d.title}</h1>
      </header>
      <article className="prose">
        {d.sections.map((s) => (
          <section key={s.h} className="stack" style={{ ["--gap" as string]: "10px" }}>
            <h2>{s.h}</h2>
            {s.p.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </section>
        ))}
      </article>
    </div>
  );
}
