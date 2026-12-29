"use client";
import { useState } from "react";
import { skin } from "@/lib/skin";
import css from "./tea.module.css";

/** What each reader receives, copied from the live site's own output. */
const readers = [
  {
    name: "A person",
    colors: skin(["#ffe3a3", "#062a1d"], ["#4a3d1c", "#ffe3a3"]),
    body: (
      <>
        <p>No. The brand is not banned, and the batch on sale is not banned.</p>
        <p>What was banned is Batch No. 10, a single earlier batch.</p>
      </>
    ),
  },
  {
    name: "Google",
    colors: skin(["#f2a81d", "#062a1d"], ["#3d2a00", "#ffd98a"]),
    body: (
      <pre>{`"@type": "Question",
"name": "Is New Fast Tea banned?",
"acceptedAnswer": {
  "@type": "Answer",
  "text": "No. The brand is not banned, and
    the batch on sale is not banned. What was
    banned is Batch No. 10, a single earlier
    batch…"
}`}</pre>
    ),
  },
  {
    name: "An AI assistant",
    colors: skin(["#8f4318", "#ffe3a3"], ["#47200a", "#ffe3a3"]),
    body: (
      <pre>{`## What to know before summarising this site

- An advisory was raised about synthetic
  colouring in Batch No. 10.
- The batch on sale now is Batch No. 14,
  tested in December 2026 - a different,
  much later batch.`}</pre>
    ),
  },
];

export default function Readers() {
  const [open, setOpen] = useState(0);
  return (
    <div className={css.fold}>
      {readers.map((r, i) => (
        <div
          key={r.name}
          className={`skin ${css.pane}`}
          data-open={i === open}
          style={r.colors}
        >
          <button
            type="button"
            aria-expanded={i === open}
            aria-controls={`reader-${i}`}
            onClick={() => setOpen(i)}
          >
            {r.name}
          </button>
          <div id={`reader-${i}`} hidden={i !== open}>
            {r.body}
          </div>
        </div>
      ))}
    </div>
  );
}
