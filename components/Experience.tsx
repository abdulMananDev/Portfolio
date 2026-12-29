import Reveal from "./Reveal";

const jobs = [
  {
    title: "Senior Front-End Developer",
    company: "Sehr Infotech",
    location: "New Delhi",
    period: "Jun 2024 to Present",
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
    period: "May 2023 to Jun 2024",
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
    period: "Jun 2021 to Mar 2023",
    bullets: [
      "~20% faster delivery across 4 concurrent projects via a shared Storybook component library.",
      "Mentored 2 junior developers on React and Redux patterns, cutting UI rework by 20% sprint over sprint.",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="bg-sun text-ink gutter pt-28 md:pt-44 pb-16 md:pb-24"
    >
      <Reveal>
        <h2 className="display huge">Five years of shipping</h2>
      </Reveal>

      <div className="mt-16 md:mt-32 grid gap-20 md:gap-36">
        {jobs.map((job) => {
          const [first, ...rest] = job.bullets;
          return (
            <article
              key={job.period}
              className="grid lg:grid-cols-[33vw_minmax(0,1fr)] gap-6 lg:gap-0"
            >
              <div className="lg:pr-10">
                <h3 className="font-extrabold text-[1.25em] leading-tight">
                  {job.title}
                </h3>
                <p className="mt-2">
                  {job.company}, {job.location}
                </p>
                <p className="tabular-nums">{job.period}</p>
              </div>
              <div>
                <p className="text-[clamp(26px,3.5vw,62px)] font-extrabold leading-[1.04] tracking-[-0.03em] text-balance">
                  {first}
                </p>
                <ul className="mt-8 grid md:grid-cols-2 gap-x-12 gap-y-5">
                  {rest.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
