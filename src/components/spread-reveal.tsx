"use client";

import { useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";

export interface RevealSlot {
  label: string;
  title: string;
  body: string;
  face: ReactNode;
  link: ReactNode;
}

export function SpreadReveal({ slots, back, hidden, summary }: { slots: RevealSlot[]; back: ReactNode; hidden: boolean; summary: string }) {
  const t = useTranslations("tarot");
  const [open, setOpen] = useState<boolean[]>(() => slots.map(() => !hidden));
  const allOpen = open.every(Boolean);
  const center = slots.length === 3 ? 1 : -1;
  const reveal = (i: number) => setOpen((o) => o.map((v, j) => (j === i ? true : v)));

  return (
    <>
      <div className={`spread ${slots.length === 1 ? "spread--single" : ""}`} style={{ ["--n" as string]: slots.length }}>
        {slots.map((slot, i) => (
          <div key={i} className={`spread__slot ${i === center ? "is-center" : ""}`}>
            {slots.length > 1 && <span className={`label ${i === center ? "label--accent" : ""}`}>{slot.label}</span>}
            <button
              type="button"
              className={`flip cardframe ${open[i] ? "is-open" : ""}`}
              onClick={() => reveal(i)}
              disabled={open[i]}
              aria-label={open[i] ? slot.title : `${t("reveal")}: ${slot.label}`}
            >
              <span className="flip__inner">
                <span className="flip__side flip__side--back">{back}</span>
                <span className="flip__side flip__side--front">{slot.face}</span>
              </span>
            </button>
            <span className="label" style={{ visibility: open[i] ? "hidden" : "visible" }} aria-hidden={open[i]}>
              {t("tapToReveal")}
            </span>
          </div>
        ))}
      </div>

      {!allOpen && slots.length > 1 && (
        <p className="actions actions--center" style={{ marginTop: 32 }}>
          <button type="button" className="btn btn--ghost btn--small" onClick={() => setOpen(slots.map(() => true))}>
            {t("revealAll")}
          </button>
        </p>
      )}

      <div className="reading-text" aria-live="polite">
        {slots.map((slot, i) =>
          open[i] ? (
            <section key={i} className="reading-text__item">
              <h3>
                {slots.length > 1 ? `${slot.label} · ` : ""}
                {slot.title}
              </h3>
              <div className="stack" style={{ ["--gap" as string]: "10px" }}>
                <p>{slot.body}</p>
                {slot.link}
              </div>
            </section>
          ) : null,
        )}
        {allOpen && (
          <p className="soft center" style={{ fontStyle: "italic", animation: "rise .6s ease both" }}>
            {summary}
          </p>
        )}
      </div>
    </>
  );
}
