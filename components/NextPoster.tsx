import { ViewTransition } from "react";
import Link from "next/link";
import { nextProject } from "@/lib/projects";
import type { Lang } from "@/lib/i18n/languages";
import { getWords } from "@/lib/i18n/server";
import { skin } from "@/lib/skin";

/** The top of the next poster. Clicking it brings the whole poster up. */
export default function NextPoster({
  lang,
  after,
}: {
  lang: Lang;
  after: string;
}) {
  const { t, to } = getWords(lang);
  const next = nextProject(after);
  return (
    <ViewTransition name={`poster-${next.slug}`} share="morph" default="none">
      <Link
        href={to(`/work/${next.slug}`)}
        style={skin([next.bg, next.fg], next.night.bg)}
        className="skin block gutter pt-8 pb-10 md:pb-16 overflow-clip hover:underline decoration-[0.07em] underline-offset-[0.1em] focus-visible:-outline-offset-8"
      >
        <span className="block font-extrabold">{t("Next project")}</span>
        <ViewTransition
          name={`title-${next.slug}`}
          share="morph"
          default="none"
        >
          <span
            lang="en"
            className="display mt-8 md:mt-12 block text-[clamp(34px,6vw,112px)]"
          >
            {next.title}
          </span>
        </ViewTransition>
      </Link>
    </ViewTransition>
  );
}
