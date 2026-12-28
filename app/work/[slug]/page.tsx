import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { caseStudies, getCaseStudy } from "@/lib/case-studies";
import { getProject, nextProject } from "@/lib/projects";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";

export async function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return {
    title: `${study.title} — Abdul Manan Malik`,
    description: study.summary,
    alternates: {
      canonical: `/work/${study.slug}`,
    },
    openGraph: {
      title: `${study.title} — Abdul Manan Malik`,
      description: study.summary,
      url: `/work/${study.slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${study.title} — Abdul Manan Malik`,
      description: study.summary,
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  if (!study) notFound();

  const project = getProject(slug)!;
  const next = nextProject(slug);

  return (
    <>
      <Nav />
      <main>
        <header
          style={{ background: project.bg, color: project.fg }}
          className="gutter pt-36 md:pt-48 pb-12 md:pb-16"
        >
          <h1 className="display text-[clamp(38px,9vw,168px)] text-balance mb-12 md:mb-20">
            {study.title}
          </h1>
          <div className="grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-8 lg:gap-20 items-end">
            <p className="text-2xl md:text-[32px] font-medium leading-[1.25] tracking-tight max-w-[36ch]">
              {study.summary}
            </p>
            <div className="text-lg leading-relaxed space-y-2">
              <p className="font-semibold break-words">{study.meta}</p>
              <p>{study.tags.join(", ")}</p>
            </div>
          </div>
        </header>

        <div className="gutter py-20 md:py-32 space-y-20 md:space-y-32">
          <Section title="Overview">
            <p>{study.overview}</p>
          </Section>

          {!study.showNo && (
            <Reveal className="grid md:grid-cols-2 gap-4 md:gap-6">
              <Shot slug={study.slug} n={1} title={study.title} />
              <Shot slug={study.slug} n={2} title={study.title} />
            </Reveal>
          )}

          <Section title="The problem">
            <p>{study.problem}</p>
          </Section>

          <Section title="What I built">
            <div className="space-y-10">
              {study.builtBlocks.map((block, i) => (
                <div key={i} className="space-y-4">
                  {block.heading && (
                    <h3 className="text-2xl font-bold tracking-tight text-ink">
                      {block.heading}
                    </h3>
                  )}
                  {block.paragraph && <p>{block.paragraph}</p>}
                  {block.bullets && (
                    <ul className="border-b border-rule">
                      {block.bullets.map((bullet) => (
                        <li key={bullet} className="border-t border-rule py-4">
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </Section>

          {!study.showNo && (
            <Reveal>
              <Shot slug={study.slug} n={3} title={study.title} wide />
            </Reveal>
          )}

          <Section title="Outcome">
            <p className="text-2xl md:text-[32px] font-medium leading-[1.3] tracking-tight text-ink">
              {study.outcome}
            </p>
          </Section>
        </div>

        <Link
          href={`/work/${next.slug}`}
          style={{ background: next.bg, color: next.fg }}
          className="group block gutter py-20 md:py-32"
        >
          <span className="block text-xl font-medium mb-4">Next project</span>
          <span className="display flex items-center justify-between gap-6 text-[clamp(38px,8vw,148px)]">
            {next.title}
            <ArrowRight className="shrink-0 w-[0.8em] h-[0.8em] transition-transform duration-500 group-hover:translate-x-4" />
          </span>
        </Link>
      </main>
      <Footer />
    </>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal>
      <section className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-6 lg:gap-20">
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-[-0.03em] leading-none">
          {title}
        </h2>
        <div className="text-lg md:text-xl leading-relaxed text-body max-w-[64ch]">
          {children}
        </div>
      </section>
    </Reveal>
  );
}

function Shot({
  slug,
  n,
  title,
  wide,
}: {
  slug: string;
  n: number;
  title: string;
  wide?: boolean;
}) {
  return (
    <div
      className={`relative rounded-2xl overflow-hidden border border-rule ${wide ? "aspect-[27/10]" : "aspect-video"}`}
    >
      <Image
        src={`/projects/${slug}/screen-${n}.jpg`}
        alt={`${title}, screenshot ${n}`}
        fill
        className="object-cover"
        sizes={wide ? "100vw" : "(max-width: 768px) 100vw, 50vw"}
      />
    </div>
  );
}
