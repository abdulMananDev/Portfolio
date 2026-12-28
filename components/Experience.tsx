import Reveal from "./Reveal";

const jobs = [
  {
    title: "Senior Front-End Developer",
    company: "Sehr Infotech",
    location: "New Delhi",
    period: "Jun 2024 - Present",
    bullets: [
      "Drove a 40% reduction in page load time via code splitting and lazy loading, cutting LCP from ~4s to under 2s.",
      "Shipped a TypeScript atomic component library that cut new-feature scaffolding by ~35% team-wide.",
      "Delivered 6 client modules (RBAC, dynamic filters, CSV/PDF export), contributing to 20% growth in contract renewals.",
    ],
  },
  {
    title: "Mid-Senior Front-End Developer",
    company: "Alagzoo Softwares",
    location: "Remote",
    period: "May 2023 - Jun 2024",
    bullets: [
      "Achieved top-3 SEO rankings within 3 months on a Next.js yacht-realtor platform via SSR and structured data markup.",
      "Improved on-time delivery by 15% directing standups, pair programming, and code reviews for a team of 3.",
      "Architected a multilingual i18n system supporting 4 languages across 3 new international markets.",
    ],
  },
  {
    title: "Junior Front-End Developer",
    company: "Alagzoo Softwares",
    location: "Remote",
    period: "Jun 2021 - Mar 2023",
    bullets: [
      "~20% faster delivery across 4 concurrent projects via a shared Storybook component library.",
      "Mentored 2 junior developers on React and Redux patterns, cutting UI rework by 20% sprint over sprint.",
    ],
  },
];

function HighlightNumbers({ text }: { text: string }) {
  const parts = text.split(/(~?\d+%|\d+\+|\btop-\d+\b)/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-bold text-ink">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="gutter py-28 md:py-44">
      <Reveal>
        <h2 className="display text-[clamp(40px,7vw,112px)] mb-14 md:mb-24">
          Five years of shipping
        </h2>
      </Reveal>

      {jobs.map((job) => (
        <Reveal key={job.period}>
          <article className="border-t-2 border-ink py-10 md:py-14 grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-6 lg:gap-20">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold tracking-tight leading-tight mb-3">
                {job.title}
              </h3>
              <p className="text-lg text-body">
                {job.company}, {job.location}
              </p>
              <p className="text-lg text-body tabular-nums">{job.period}</p>
            </div>
            <ul className="space-y-5 text-lg text-body leading-relaxed max-w-[62ch]">
              {job.bullets.map((b, i) => (
                <li
                  key={b}
                  className={
                    i === 0
                      ? "text-2xl md:text-[32px] text-ink leading-[1.25] tracking-tight font-medium pb-2"
                      : ""
                  }
                >
                  {i === 0 ? b : <HighlightNumbers text={b} />}
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      ))}
    </section>
  );
}
