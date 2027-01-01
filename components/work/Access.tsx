"use client";
import { useState } from "react";
import { Lock } from "lucide-react";
import { useWords } from "@/components/language/Speak";
import css from "./work.module.css";

/** Pick who is looking, and see which rows open for them. */
export default function Access({
  label,
  people,
  rows,
  note,
}: {
  label: string;
  people: string[];
  /** `who` is the index of the one person allowed in */
  rows: { text: string; who: number }[];
  note: string;
}) {
  const [me, setMe] = useState(0);
  const { t } = useWords();
  return (
    <div>
      <div role="group" aria-label={label} className={css.pair}>
        {people.map((p, i) => (
          <button
            key={p}
            type="button"
            aria-pressed={i === me}
            onClick={() => setMe(i)}
          >
            {p}
          </button>
        ))}
      </div>
      <ul className={css.access} aria-live="polite">
        {rows.map((r) => (
          <li key={r.text} data-open={r.who === me}>
            <span>{r.text}</span>
            <span>
              {r.who === me ? (
                t("Open")
              ) : (
                <>
                  <Lock size={18} strokeWidth={3} aria-hidden="true" />
                  {t("Locked")}
                </>
              )}
            </span>
          </li>
        ))}
      </ul>
      <p className={css.note}>{note}</p>
    </div>
  );
}
