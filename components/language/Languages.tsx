"use client";
import { usePathname } from "next/navigation";
import { langs, languages, pathIn, splitPath } from "@/lib/i18n/languages";
import { projects } from "@/lib/projects";
import { useWords } from "./Speak";

/** This page in every language, each named in its own. */
export default function Languages({
  className,
  onPick,
}: {
  className: string;
  onPick?: () => void;
}) {
  const { lang, t } = useWords();
  const { path } = splitPath(usePathname());
  // A dead link stays dead in every language, so that page offers the homepage
  const page = projects.some((p) => path === `/work/${p.slug}`) ? path : "/";
  return (
    <ul className={className} aria-label={t("Language")}>
      {langs.map((l) => (
        <li key={l}>
          {/* A plain link: each language is a document of its own */}
          <a
            href={pathIn(l, page)}
            hrefLang={l}
            lang={l}
            aria-current={l === lang ? "true" : undefined}
            onClick={onPick}
            className="tongue"
          >
            {languages[l].name}
          </a>
        </li>
      ))}
    </ul>
  );
}
