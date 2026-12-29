import { ViewTransition } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";
import ProjectArt from "./ProjectArt";

/** Titles break where they look best at poster size */
const breaks: Record<string, string[]> = {
  "territory-intelligence": ["Territory", "Intelligence"],
  "indonesia-dashboard": ["Indonesia", "Digital Economy"],
};

/**
 * A project's poster. The homepage links it to the case study; the case study
 * opens with the same poster, so one grows into the other.
 */
export default function Poster({
  project: p,
  as: Title,
  summary,
}: {
  project: Project;
  as: "h1" | "h3";
  summary?: string;
}) {
  const lines = breaks[p.slug] ?? [p.title];
  const home = Title === "h3";
  return (
    <ViewTransition name={`poster-${p.slug}`} share="morph" default="none">
      <article
        data-art-area
        className="poster"
        style={
          {
            background: p.bg,
            color: p.fg,
            "--lines": lines.length,
            "--btn": p.accent,
            "--on-btn": p.onAccent,
          } as React.CSSProperties
        }
      >
        <ViewTransition name={`title-${p.slug}`} share="morph" default="none">
          <Title className="display poster-title">
            {lines.map((l, i) => (
              <span key={l} className="block">
                {l}
                {i < lines.length - 1 && " "}
              </span>
            ))}
          </Title>
        </ViewTransition>
        <ViewTransition name={`art-${p.slug}`} share="morph" default="none">
          <div className="poster-art">
            <ProjectArt slug={p.slug} />
          </div>
        </ViewTransition>
        <div className="poster-text">
          <p className="font-extrabold">{p.kind}</p>
          <p>{p.role}</p>
          <p className="mt-4">{summary ?? p.description}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            {home && (
              <Link href={`/work/${p.slug}`} className="btn">
                Read the case study
                <span className="sr-only">: {p.title}</span>
                <ArrowRight size={18} strokeWidth={3} aria-hidden="true" />
              </Link>
            )}
            {p.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="link inline-flex items-center gap-1 py-3 font-bold"
              >
                {l.label}
                <span className="sr-only">
                  {" "}
                  of {p.title}, opens in a new tab
                </span>
                <ArrowUpRight size={18} strokeWidth={2.6} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </article>
    </ViewTransition>
  );
}
