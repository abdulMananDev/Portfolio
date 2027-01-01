"use client";
import { useState } from "react";
import { useWords } from "@/components/language/Speak";
import { groups, moves } from "./moves";
import css from "./tea.module.css";

/** A results page where every result is one SEO move, with its real code. */
export default function Results() {
  const { t } = useWords();
  const [group, setGroup] = useState<string>("All");
  const [open, setOpen] = useState(0);
  const shown = moves
    .map((m, i) => ({ ...m, i }))
    .filter((m) => group === "All" || m.group === group);

  const pick = (g: string) => {
    setGroup(g);
    if (g !== "All" && moves[open].group !== g)
      setOpen(moves.findIndex((m) => m.group === g));
  };

  return (
    <div className={css.results}>
      <p className={css.query}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M10 3a7 7 0 1 0 0 14a7 7 0 0 0 0-14M15 15l7 7"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.4"
          />
        </svg>
        {t("how do you fix what search says about a brand?")}
      </p>
      <div
        className={css.filters}
        role="group"
        aria-label={t("Show")}
        data-needs-script
      >
        {["All", ...groups].map((g) => (
          <button
            key={g}
            type="button"
            aria-pressed={group === g}
            onClick={() => pick(g)}
          >
            {t(g)}{" "}
            <span>
              {g === "All"
                ? moves.length
                : moves.filter((m) => m.group === g).length}
            </span>
          </button>
        ))}
      </div>
      <div className={css.found}>
        <ol>
          {shown.map((m) => (
            <li key={m.title} data-open={m.i === open}>
              <p className={css.where}>
                <bdi>{t(m.where)}</bdi> <span>{t(m.group)}</span>
              </p>
              <h3>
                <button
                  type="button"
                  aria-expanded={m.i === open}
                  onClick={() => setOpen(m.i)}
                >
                  {t(m.title)}
                </button>
              </h3>
              <p>{t(m.text)}</p>
              {m.i === open && (
                <pre className={css.inline} dir="ltr" lang="en">
                  {m.code}
                </pre>
              )}
            </li>
          ))}
        </ol>
        <div className={css.code} aria-hidden="true">
          <p>
            <bdi>{t(moves[open].where)}</bdi>
          </p>
          <pre key={open} dir="ltr" lang="en">
            {moves[open].code}
          </pre>
        </div>
      </div>
    </div>
  );
}
