"use client";
import { useRef } from "react";
import { useWords } from "@/components/language/Speak";
import { useSeen } from "./useSeen";
import css from "./jobs.module.css";

/** A hundred visits, and the 35 that arrived after the move. */
export default function Visits() {
  const { t } = useWords();
  const ref = useRef<HTMLDivElement>(null);
  useSeen(
    ref,
    () => ref.current?.classList.add(css.early),
    () => ref.current?.classList.remove(css.early),
  );
  return (
    <div>
      <div
        ref={ref}
        role="img"
        aria-label={t(
          "135 dots: 100 for the visits before, and 35 more in blue",
        )}
        className={css.visits}
      >
        {Array.from({ length: 135 }, (_, i) => (
          <i
            key={i}
            data-new={i >= 100 || undefined}
            style={{ "--d": `${(i - 100) * 0.035}s` } as React.CSSProperties}
          />
        ))}
      </div>
      <p className={css.under}>
        {t("For every 100 visits from search before, 135 after.")}
      </p>
    </div>
  );
}
