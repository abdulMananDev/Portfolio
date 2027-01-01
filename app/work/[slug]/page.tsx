import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { caseStudies, getCaseStudy } from "@/lib/case-studies";
import { getProject } from "@/lib/projects";
import { skin } from "@/lib/skin";
import { workMetadata } from "@/lib/site";
import { figures } from "@/components/work/figures";
import TryMap from "@/components/map/TryMap";
import Footer from "@/components/footer/Footer";
import Nav from "@/components/Nav";
import NextPoster from "@/components/NextPoster";
import Poster from "@/components/Poster";
import Reveal from "@/components/Reveal";

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  const project = getProject(slug);
  if (!study || !project) return {};
  return workMetadata(slug, project.title, study.summary);
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  const project = getProject(slug);
  if (!study || !project) notFound();

  const ground = skin([project.bg, project.fg], project.night.bg, study.ink.ground);
  const accent = skin([project.accent, project.onAccent], project.night.accent, study.ink.accent);
  const deep = skin([project.deep, project.onDeep], project.night.deep, study.ink.deep);
  const drawn = figures[slug];

  return (
    <>
      <Nav />
      <main className="work">
        <Poster project={project} as="h1" summary={study.summary} />

        {/* Calm: what it is */}
        <section
          style={deep}
          className="skin gutter min-h-[64svh] grid md:grid-cols-2 items-center gap-x-[6vw] gap-y-14 py-24"
        >
          <div className="max-w-[27em] text-[clamp(19px,1.6vw,28px)] leading-[1.38]">
            <h2 className="sr-only">Overview</h2>
            <p>{study.overview}</p>
            <p className="mt-7 text-[0.8em]">
              Built with {project.tech.slice(0, -1).join(", ")} and{" "}
              {project.tech.at(-1)}.
            </p>
          </div>
          {drawn.overview}
        </section>

        {/* Loud: what was wrong */}
        <section style={accent} className="skin gutter py-20 md:py-28">
          <Reveal>
            <h2 className="display title">{study.problemTitle}</h2>
          </Reveal>
          <div className="mt-8 md:mt-14 grid md:grid-cols-2 items-center gap-x-[6vw] gap-y-12">
            <div>{drawn.problem}</div>
            <p className="max-w-[42ch]">{study.problem}</p>
          </div>
        </section>

        {slug === "territory-intelligence" && (
          <section style={ground} className="skin overflow-clip pt-20 md:pt-28">
            <TryMap />
          </section>
        )}

        {/* Calm: how it was solved */}
        <section style={ground} className="skin gutter py-20 md:py-32">
          <Reveal>
            <h2 className="display title">What I built</h2>
          </Reveal>
          <div className="mt-12 md:mt-20 grid gap-20 md:gap-28">
            {study.builtBlocks.map((block, i) => (
              <div
                key={block.heading}
                className="grid md:grid-cols-2 items-center gap-x-[6vw] gap-y-10"
              >
                <div>
                  <h3 className="text-[clamp(24px,2.4vw,42px)] font-extrabold leading-[1.02] tracking-[-0.035em] text-balance">
                    {block.heading}
                  </h3>
                  <div className="mt-6 grid gap-5 max-w-[46ch]">
                    {block.paragraph && <p>{block.paragraph}</p>}
                    {block.bullets && (
                      <ul className="grid gap-5">
                        {block.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
                <div>{drawn.built[i]}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Loud: how it ended */}
        <section style={deep} className="skin gutter py-20 md:py-28">
          <Reveal>
            <h2 className="display title">{study.outcomeTitle}</h2>
          </Reveal>
          <div className="mt-8 md:mt-14 grid md:grid-cols-2 items-center gap-x-[6vw] gap-y-12">
            <div>{drawn.outcome}</div>
            <p className="max-w-[42ch]">{study.outcome}</p>
          </div>
        </section>

        <NextPoster after={slug} />
      </main>
      <Footer />
    </>
  );
}
