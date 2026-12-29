import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import { caseStudies, getCaseStudy } from "@/lib/case-studies";
import { getProject } from "@/lib/projects";
import { skin } from "@/lib/skin";
import { workMetadata } from "@/lib/site";
import Footer from "@/components/Footer";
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
      <main>
        <Poster project={project} as="h1" summary={study.summary} />

        {/* Calm: what it is */}
        <section
          style={deep}
          className="skin gutter min-h-[86svh] grid items-center py-28"
        >
          <div className="md:ml-[33vw] max-w-[27em] text-[clamp(20px,2.1vw,36px)] leading-[1.32]">
            <h2 className="sr-only">Overview</h2>
            <p>{study.overview}</p>
            <p className="mt-8 text-[0.72em]">
              Built with {project.tech.slice(0, -1).join(", ")} and{" "}
              {project.tech.at(-1)}.
            </p>
          </div>
        </section>

        {/* Loud: what was wrong */}
        <section
          style={accent}
          className="skin gutter pt-24 md:pt-36 pb-24 md:pb-40"
        >
          <Reveal>
            <h2 className="display huge">{study.problemTitle}</h2>
          </Reveal>
          <p className="mt-12 md:mt-24 md:ml-[50vw] max-w-[42ch]">
            {study.problem}
          </p>
        </section>

        {study.shot && (
          <div style={ground} className="skin overflow-clip pt-20 md:pt-32">
            <Image
              src={study.shot.src}
              alt={study.shot.alt}
              width={study.shot.width}
              height={study.shot.height}
              sizes="(max-width: 900px) 120vw, 88vw"
              className="block max-w-none h-auto w-[120vw] md:w-[88vw] ml-[14vw]"
            />
          </div>
        )}

        {/* Calm: how it was solved */}
        <section style={ground} className="skin gutter py-24 md:py-44">
          <Reveal>
            <h2 className="display huge">What I built</h2>
          </Reveal>
          <div className="mt-14 md:mt-28 grid gap-14 md:gap-20">
            {study.builtBlocks.map((block, i) => (
              <div
                key={i}
                className="grid md:grid-cols-[33vw_minmax(0,1fr)] gap-4 md:gap-0"
              >
                <h3 className="md:pr-12 text-[clamp(24px,2.4vw,42px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-balance">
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
        <section
          style={deep}
          className="skin gutter pt-24 md:pt-36 pb-24 md:pb-40"
        >
          <Reveal>
            <h2 className="display huge">{study.outcomeTitle}</h2>
          </Reveal>
          <p className="mt-12 md:mt-24 md:ml-[50vw] max-w-[42ch]">
            {study.outcome}
          </p>
        </section>

        <NextPoster after={slug} />
      </main>
      <Footer />
    </>
  );
}
