import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { caseStudies, getCaseStudy } from "@/lib/case-studies";
import { getProject } from "@/lib/projects";
import { skin } from "@/lib/skin";
import { workMetadata } from "@/lib/site";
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

  const ground = skin([project.bg, project.fg], project.night.bg);
  const accent = skin([project.accent, project.onAccent], project.night.accent);
  const deep = skin([project.deep, project.onDeep], project.night.deep);

  return (
    <>
      <Nav />
      <main className="work">
        <Poster project={project} as="h1" summary={study.summary} />

        {/* Calm: what it is */}
        <section
          style={deep}
          className="skin gutter min-h-[64svh] grid items-center py-24"
        >
          <div className="md:ml-[33vw] max-w-[27em] text-[clamp(19px,1.6vw,28px)] leading-[1.38]">
            <h2 className="sr-only">Overview</h2>
            <p>{study.overview}</p>
            <p className="mt-7 text-[0.8em]">
              Built with {project.tech.slice(0, -1).join(", ")} and{" "}
              {project.tech.at(-1)}.
            </p>
          </div>
        </section>

        {/* Loud: what was wrong */}
        <section style={accent} className="skin gutter py-20 md:py-28">
          <Reveal>
            <h2 className="display title">{study.problemTitle}</h2>
          </Reveal>
          <p className="mt-8 md:mt-14 md:ml-[50vw] max-w-[42ch]">
            {study.problem}
          </p>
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
          <div className="mt-12 md:mt-20 grid gap-12 md:gap-16">
            {study.builtBlocks.map((block, i) => (
              <div
                key={i}
                className="grid md:grid-cols-[33vw_minmax(0,1fr)] gap-4 md:gap-0"
              >
                <h3 className="md:pr-12 text-[clamp(21px,1.75vw,32px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-balance">
                  {block.heading ?? "The work"}
                </h3>
                <div className="grid gap-5 max-w-[52ch]">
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
            ))}
          </div>
        </section>

        {/* Loud: how it ended */}
        <section style={deep} className="skin gutter py-20 md:py-28">
          <Reveal>
            <h2 className="display title">{study.outcomeTitle}</h2>
          </Reveal>
          <p className="mt-8 md:mt-14 md:ml-[50vw] max-w-[42ch]">
            {study.outcome}
          </p>
        </section>

        <NextPoster after={slug} />
      </main>
      <Footer />
    </>
  );
}
