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
      <main>
        <Poster project={project} as="h1" summary={study.summary} />

        {/* Calm: what it is */}
        <section
          style={deep}
          className="skin gutter min-h-[86svh] grid md:grid-cols-2 items-center gap-x-[6vw] gap-y-14 py-24 md:py-28"
        >
          <div className="max-w-[27em] text-[clamp(20px,1.75vw,32px)] leading-[1.32]">
            <h2 className="sr-only">Overview</h2>
            <p>{study.overview}</p>
            <p className="mt-8 text-[0.72em]">
              Built with {project.tech.slice(0, -1).join(", ")} and{" "}
              {project.tech.at(-1)}.
            </p>
          </div>
          {drawn.overview}
        </section>

        {/* Loud: what was wrong */}
        <section
          style={accent}
          className="skin gutter pt-24 md:pt-36 pb-24 md:pb-40"
        >
          <Reveal>
            <h2 className="display huge">{study.problemTitle}</h2>
          </Reveal>
          <div className="mt-12 md:mt-24 grid md:grid-cols-2 items-center gap-x-[6vw] gap-y-12">
            <div>{drawn.problem}</div>
            <p className="max-w-[42ch]">{study.problem}</p>
          </div>
        </section>

        {slug === "territory-intelligence" && (
          <section style={ground} className="skin overflow-clip pt-24 md:pt-40">
            <TryMap />
          </section>
        )}

        {/* Calm: how it was solved */}
        <section style={ground} className="skin gutter py-24 md:py-44">
          <Reveal>
            <h2 className="display huge">What I built</h2>
          </Reveal>
          <div className="mt-14 md:mt-28 grid gap-24 md:gap-40">
            {study.builtBlocks.map((block, i) => (
              <div
                key={block.heading}
                className="grid md:grid-cols-2 items-center gap-x-[6vw] gap-y-10"
              >
                <div>
                  <h3 className="text-[clamp(28px,3.2vw,60px)] font-extrabold leading-[1.02] tracking-[-0.035em] text-balance">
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
        <section
          style={deep}
          className="skin gutter pt-24 md:pt-36 pb-24 md:pb-40"
        >
          <Reveal>
            <h2 className="display huge">{study.outcomeTitle}</h2>
          </Reveal>
          <div className="mt-12 md:mt-24 grid md:grid-cols-2 items-center gap-x-[6vw] gap-y-12">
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
