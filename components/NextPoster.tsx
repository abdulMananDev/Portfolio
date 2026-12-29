import { ViewTransition } from "react";
import Link from "next/link";
import { nextProject } from "@/lib/projects";
import { skin } from "@/lib/skin";

/** The top of the next poster. Clicking it brings the whole poster up. */
export default function NextPoster({ after }: { after: string }) {
  const next = nextProject(after);
  return (
    <ViewTransition name={`poster-${next.slug}`} share="morph" default="none">
      <Link
        href={`/work/${next.slug}`}
        style={skin([next.bg, next.fg], next.night.bg)}
        className="skin block gutter pt-8 pb-10 md:pb-16 overflow-clip hover:underline decoration-[0.07em] underline-offset-[0.1em] focus-visible:-outline-offset-8"
      >
        <span className="block font-extrabold">Next project</span>
        <ViewTransition
          name={`title-${next.slug}`}
          share="morph"
          default="none"
        >
          <span className="display mt-10 md:mt-20 block text-[clamp(42px,9.6vw,190px)]">
            {next.title}
          </span>
        </ViewTransition>
      </Link>
    </ViewTransition>
  );
}
