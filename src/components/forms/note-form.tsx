"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { saveNoteAction, type NoteState } from "@/lib/actions/readings";

export function NoteForm({ id, note }: { id: string; note: string | null }) {
  const t = useTranslations("readings");
  const [state, action, pending] = useActionState<NoteState, FormData>(saveNoteAction, undefined);
  return (
    <form action={action} className="form note-form">
      <input type="hidden" name="id" value={id} />
      <div className="field">
        <label className="label label--accent" htmlFor="note">
          {t("note")}
        </label>
        <textarea className="textarea" id="note" name="note" maxLength={4000} defaultValue={note ?? ""} placeholder={t("notePlaceholder")} />
      </div>
      <div className="actions">
        <button type="submit" className="btn btn--small" disabled={pending}>
          {t("saveNote")}
        </button>
        {state?.saved && !pending && (
          <span className="label" role="status">
            {t("saved")} ✓
          </span>
        )}
      </div>
    </form>
  );
}
