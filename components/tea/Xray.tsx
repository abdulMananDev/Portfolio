"use client";
import { type CSSProperties, useState } from "react";
import { useWords } from "@/components/language/Speak";
import css from "./tea.module.css";

/** One article on the live site, line by line: what it shows, and what it tells Google */
const rows: { kind: string; see: string; read: string }[] = [
  {
    kind: "crumb",
    see: "Transparency / Batch No. 14",
    read: `"@type": "BreadcrumbList"
Home > Transparency > Batch No. 14…`,
  },
  {
    kind: "title",
    see: "Batch No. 14: seven dyes tested, none detected",
    read: `"@type": "Article",
"headline": "Batch No. 14: seven dyes
  tested, none detected"`,
  },
  {
    kind: "small",
    see: "26 December 2026, New Fast Tea",
    read: `"datePublished": "2026-12-26",
"publisher": { "@id": "/#organization" }`,
  },
  {
    kind: "link",
    see: "Read the signed report (PDF)",
    read: `"citation": "/reports/nft-batch-14….pdf"`,
  },
  {
    kind: "ask",
    see: "Was Tartrazine tested in New Fast Tea Batch No. 14?",
    read: `"@type": "Question",
"name": "Was Tartrazine tested in
  New Fast Tea Batch No. 14?"`,
  },
  {
    kind: "text",
    see: "No. It was not among the seven, so it is untested rather than cleared.",
    read: `"acceptedAnswer": { "@type": "Answer",
  "text": "No. Tartrazine was not among
  the seven parameters…" }`,
  },
  {
    kind: "text",
    see: "Sunset Yellow FCF: not detected",
    read: `"mentions": { "name": "Sunset Yellow FCF",
  "sameAs": "…/wiki/Sunset_Yellow_FCF" }`,
  },
];

export default function Xray() {
  const { t } = useWords();
  const [at, setAt] = useState(50);
  return (
    <div
      className={css.xray}
      // The article and its code are English, so they stay left to right
      dir="ltr"
      style={{ "--at": `${at}%` } as CSSProperties}
      data-needs-script
    >
      <div className={css.sheet}>
        <p className={css.sides} aria-hidden="true">
          <b>{t("You see")}</b>
          <b>{t("Google reads")}</b>
        </p>
        {rows.map((r) => (
          <div key={r.read} className={css.line} data-kind={r.kind}>
            <p lang="en">{r.see}</p>
            <pre lang="en">{r.read}</pre>
          </div>
        ))}
        <i className={css.beam} aria-hidden="true" />
        <input
          type="range"
          min={0}
          max={100}
          value={at}
          aria-label={t("Slide between what you see and what Google reads")}
          aria-valuetext={t("{n}% of the page as you see it", { n: at })}
          onChange={(e) => setAt(+e.target.value)}
        />
      </div>
    </div>
  );
}
