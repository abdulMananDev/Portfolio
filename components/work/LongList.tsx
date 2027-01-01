"use client";
import { useState } from "react";
import css from "./work.module.css";

const ROWS = 50_000;
const TALL = 46;
const SHOWN = 14;

/** A real 50,000-row list. Only the rows in view are ever on the page. */
export default function LongList() {
  const [first, setFirst] = useState(0);
  return (
    <div>
      <div
        className={css.list}
        tabIndex={0}
        role="region"
        aria-label="A list of 50,000 made-up rows"
        onScroll={(e) =>
          setFirst(
            Math.min(
              ROWS - SHOWN,
              Math.max(0, Math.floor(e.currentTarget.scrollTop / TALL) - 1),
            ),
          )
        }
      >
        <div style={{ height: ROWS * TALL }}>
          {Array.from({ length: SHOWN }, (_, k) => {
            const i = first + k;
            return (
              <p key={i} style={{ top: i * TALL }}>
                <span>Row {(i + 1).toLocaleString("en")}</span>
                <i style={{ width: `${12 + ((i * 7919) % 43)}%` }} />
              </p>
            );
          })}
        </div>
      </div>
      <p className={css.note}>
        Scroll it. 50,000 rows, and only {SHOWN} are on the page at once.
      </p>
    </div>
  );
}
