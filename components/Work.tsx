"use client";
import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/lib/projects";
import ProjectArt from "./ProjectArt";
import Reveal from "./Reveal";

function Poster({ project: p }: { project: Project }) {
  const marker = useRef<HTMLDivElement>(null);
  return (
    <>
      <div ref={marker} aria-hidden="true" />
      <article
        style={{ background: p.bg, color: p.fg }}
        className="poster flex flex-col justify-between gap-10 gutter pt-24 pb-10 overflow-clip"
        // Posters cover each other, so bring one back when keyboard focus enters it
        onFocus={(e) => {
          if (e.target.matches(":focus-visible"))
            marker.current?.scrollIntoView();
        }}
      >
        <h3 className="display text-[clamp(38px,7.6vw,132px)] text-balance">
          {p.title}
        </h3>
        <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-20 lg:min-h-0 lg:flex-1 items-end">
          <div className="order-2 lg:order-1">
            <p className="font-semibold text-lg">{p.kind}</p>
            <p className="text-lg mb-5">{p.role}</p>
            <p className="text-lg leading-relaxed max-w-[52ch] mb-5">
              {p.description}
            </p>
            <p className="text-base leading-relaxed mb-8">
              {p.tech.join(", ")}
            </p>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-4 text-lg font-semibold">
              {p.caseStudy && (
                <Link
                  href={`/work/${p.slug}`}
                  style={{ background: p.fg, color: p.bg }}
                  className="group inline-flex items-center gap-2 h-12 px-6 rounded-full text-base"
                >
                  Read the case study
                  <span className="sr-only">: {p.title}</span>
                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              )}
              {p.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link inline-flex items-center gap-1 py-2"
                >
                  {l.label}
                  <span className="sr-only">
                    {" "}
                    of {p.title}, opens in a new tab
                  </span>
                  <ArrowUpRight size={18} />
                </a>
              ))}
            </div>
          </div>
          <div className="order-1 lg:order-2 lg:h-full lg:min-h-0 flex items-end justify-end">
            <ProjectArt slug={p.slug} />
          </div>
        </div>
      </article>
    </>
  );
}

export default function Work() {
  return (
    <section id="work">
      <div className="gutter pb-14">
        <Reveal>
          <h2 className="display text-[clamp(40px,7vw,112px)]">
            Selected work
          </h2>
        </Reveal>
      </div>
      {projects.map((p) => (
        <Poster key={p.slug} project={p} />
      ))}
    </section>
  );
}
