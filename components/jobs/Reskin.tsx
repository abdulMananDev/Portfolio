"use client";
import { useEffect, useRef, useState } from "react";
import { useWords } from "@/components/language/Speak";
import { useSeen } from "./useSeen";
import css from "./jobs.module.css";

/** Eight sections, drawn once and used by both dashboards. */
const sections = [
  "M10 70V44H26V70ZM34 70V22H50V70ZM58 70V34H74V70ZM82 70V10H98V70Z",
  "M6 60L30 36L52 48L78 18L104 30V42L80 32L54 62L30 50L6 72Z",
  "M10 14L40 8L52 30L30 44L8 36ZM58 8L100 14L96 38L60 32ZM12 48L34 50L44 72L14 70ZM52 42L98 46L88 72L54 70Z",
  "M55 8A32 32 0 1 1 23 40H41A14 14 0 1 0 55 26Z",
  "M8 12H102V24H8ZM8 34H76V46H8ZM8 56H90V68H8Z",
  "M8 8H34V34H8ZM42 8H68V34H42ZM76 8H102V34H76ZM8 42H34V68H8ZM42 42H68V68H42Z",
  "M6 72V52L36 40L64 46L104 12V72Z",
  "M20 58A10 10 0 1 0 20 38A10 10 0 1 0 20 58ZM52 36A14 14 0 1 0 52 8A14 14 0 1 0 52 36ZM82 72A18 18 0 1 0 82 36A18 18 0 1 0 82 72Z",
];

export default function Reskin() {
  const { t } = useWords();
  const ref = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [second, setSecond] = useState(false);
  useSeen(
    ref,
    () => {},
    () => (timer.current = setTimeout(() => setSecond(true), 1100)),
  );
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <div>
      <div ref={ref} className={css.board} data-second={second}>
        <p aria-live="polite">
          {t(
            second
              ? "Indonesia Digital Economy Dashboard"
              : "ICDT Trade Dashboard",
          )}
        </p>
        <div
          role="img"
          aria-label={t("A dashboard of eight sections with maps and charts")}
          className={css.sections}
        >
          {sections.map((d, i) => (
            <div
              key={d}
              style={{ "--d": `${i * 0.05}s` } as React.CSSProperties}
            >
              <svg viewBox="0 0 110 80" aria-hidden="true">
                <path d={d} fill="currentColor" />
              </svg>
            </div>
          ))}
        </div>
      </div>
      <div className={css.under}>
        <button
          type="button"
          className="btn"
          data-needs-script
          onClick={() => {
            clearTimeout(timer.current);
            setSecond(!second);
          }}
        >
          {t(second ? "Back to the first" : "Re-skin it")}
        </button>
        <p>{t("Same eight sections, a new country.")}</p>
      </div>
    </div>
  );
}
