"use client";
import { useState } from "react";
import { useWords } from "@/components/language/Speak";
import { msg } from "@/lib/i18n/words";
import css from "./tea.module.css";

const nodes = {
  brand: { name: "New Fast Tea", type: "Organization", x: 50, y: 9 },
  site: { name: msg("The website"), type: "WebSite", x: 19, y: 30 },
  trail: { name: msg("Breadcrumbs"), type: "BreadcrumbList", x: 81, y: 30 },
  article: { name: msg("Batch 14 article"), type: "Article", x: 50, y: 51 },
  results: { name: msg("Lab results"), type: "ItemList", x: 19, y: 73 },
  report: { name: msg("Signed report"), type: "PDF", x: 81, y: 73 },
  dyes: { name: msg("The dyes"), type: "Wikipedia", x: 50, y: 92 },
} as const;
type Id = keyof typeof nodes;

const links: { from: Id; to: Id; word: string; says: string }[] = [
  {
    from: "site",
    to: "brand",
    word: "publisher",
    says: msg("The brand runs this website."),
  },
  {
    from: "article",
    to: "brand",
    word: "author",
    says: msg("The brand wrote this article."),
  },
  {
    from: "article",
    to: "site",
    word: "isPartOf",
    says: msg("The article belongs to this website."),
  },
  {
    from: "article",
    to: "trail",
    word: "breadcrumb",
    says: msg("This is where the article sits on the site."),
  },
  {
    from: "article",
    to: "results",
    word: "about",
    says: msg("The article is about these results, not a rival to them."),
  },
  {
    from: "article",
    to: "report",
    word: "citation",
    says: msg("This signed report is the proof."),
  },
  {
    from: "article",
    to: "dyes",
    word: "mentions",
    says: msg("These are the exact dyes it means."),
  },
];

/** How the site's data joins up. Pick a part to see what it tells a search engine. */
export default function Links() {
  const { t } = useWords();
  const [at, setAt] = useState<Id>("article");
  const mine = links.filter((l) => l.from === at || l.to === at);
  return (
    <div className={css.links}>
      <div className={css.web} role="group" aria-label={t("Parts of the data")}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          {[...links]
            .sort((a, b) => +mine.includes(a) - +mine.includes(b))
            .map((l) => (
              <line
                key={l.word}
                x1={nodes[l.from].x}
                y1={nodes[l.from].y}
                x2={nodes[l.to].x}
                y2={nodes[l.to].y}
                data-on={mine.includes(l) || undefined}
              />
            ))}
        </svg>
        {(Object.keys(nodes) as Id[]).map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={at === id}
            style={{ left: `${nodes[id].x}%`, top: `${nodes[id].y}%` }}
            onClick={() => setAt(id)}
            onPointerEnter={(e) => e.pointerType === "mouse" && setAt(id)}
          >
            {t(nodes[id].name)}
            <small>{nodes[id].type}</small>
          </button>
        ))}
      </div>
      <ul aria-live="polite">
        {mine.map((l) => (
          <li key={l.word}>
            <code>{l.word}</code>
            {t(l.says)}
          </li>
        ))}
      </ul>
    </div>
  );
}
