import type { ReactNode } from "react";
import { getProject } from "@/lib/projects";
import type { Lang } from "@/lib/i18n/languages";
import { getWords } from "@/lib/i18n/server";
import { msg } from "@/lib/i18n/words";
import { skin } from "@/lib/skin";
import Race from "./jobs/Race";
import Reskin from "./jobs/Reskin";
import Visits from "./jobs/Visits";
import Reveal from "./Reveal";

type Job = {
  title: string;
  company: string;
  period: string;
  /** The island whose colours the job wears: something built there */
  wears: string;
  result: [string, string];
  about: string;
  demo: ReactNode;
  facts: { big: string; small: string }[];
};

/** Everything here comes from the resume in public/resume. Keep the two in step. */
const jobs: Job[] = [
  {
    title: msg("Senior Front-End Developer"),
    company: msg("Sehr Infotech, remote"),
    period: msg("Jun 2024 to Jun 2026"),
    wears: "leadvector",
    result: [msg("A minute of waiting."), msg("Now ten seconds.")],
    about: msg(
      "I led the redesign of an old sales-territory platform into a product ready for market.",
    ),
    demo: <Race />,
    facts: [
      { big: "~100", small: msg("prospects signed up after the redesign") },
      {
        big: msg("Solo"),
        small: msg("on the front end of LeadVector AI, site and app"),
      },
      {
        big: "2",
        small: msg("developers brought up to speed on the old code"),
      },
    ],
  },
  {
    title: msg("Mid-Senior Front-End Developer"),
    company: msg("Alagzoo Softwares, remote"),
    period: msg("Apr 2023 to May 2024"),
    wears: "upliftarray",
    result: [msg("Rebuilt for search."), msg("35% more traffic.")],
    about: msg(
      "I led a team of four moving Digital RX from React to Next.js, so pages arrive ready to read.",
    ),
    demo: <Visits />,
    facts: [
      { big: "7", small: msg("months, start to finish") },
      {
        big: "+30%",
        small: msg("adoption of UpliftArray after chat and video"),
      },
      { big: "20%", small: msg("less time to turn a feature around") },
    ],
  },
  {
    title: msg("Junior Front-End Developer"),
    company: msg("Alagzoo Softwares, remote"),
    period: msg("Jun 2021 to Mar 2023"),
    wears: "indonesia-dashboard",
    result: [msg("Built in two weeks."), msg("Still in use.")],
    about: msg(
      "I built a trade dashboard alone, in parts that could be used again. It later became Indonesia’s.",
    ),
    demo: <Reskin />,
    facts: [
      { big: "8", small: msg("sections of maps and charts") },
      { big: "34", small: msg("provinces in the second version") },
      { big: "WCAG", small: msg("fixes checked before every release") },
    ],
  },
];

export default function Experience({ lang }: { lang: Lang }) {
  const { t } = getWords(lang);
  return (
    <section id="experience">
      {jobs.map((job, i) => {
        const p = getProject(job.wears)!;
        return (
          <article
            key={job.period}
            className="skin gutter py-24 md:py-36 overflow-clip"
            style={skin([p.bg, p.fg], p.night.bg, [p.accent, p.onAccent])}
          >
            {i === 0 && (
              <Reveal>
                <h2 className="display huge mb-24 md:mb-44">
                  {t("Five years. Three jobs.")}
                </h2>
              </Reveal>
            )}
            <div className="grid lg:grid-cols-[minmax(0,1fr)_25vw] gap-x-[4vw] gap-y-8 items-end">
              <h3 className="display text-[calc(7.6vw*var(--fit,1))] lg:text-[calc(clamp(38px,5.5vw,120px)*var(--fit,1))]">
                <span className="block">{t(job.result[0])} </span>
                <span className="strip whitespace-nowrap mt-[0.2em] ms-[0.12em]">
                  {t(job.result[1])}
                </span>
              </h3>
              <div>
                <p className="font-extrabold leading-tight">{t(job.title)}</p>
                <p>{t(job.company)}</p>
                <p className="tabular-nums">{t(job.period)}</p>
              </div>
            </div>
            <p className="mt-8 md:mt-10 max-w-[40ch] text-[1.15em] leading-[1.35]">
              {t(job.about)}
            </p>
            <div className="mt-12 md:mt-20">{job.demo}</div>
            <ul className="mt-16 md:mt-24 grid md:grid-cols-3 gap-x-[3vw] gap-y-8">
              {job.facts.map((f) => (
                <li key={f.small}>
                  <b className="display block text-[clamp(44px,5.4vw,112px)]">
                    {t(f.big)}
                  </b>
                  <span className="mt-3 block max-w-[24ch]">{t(f.small)}</span>
                </li>
              ))}
            </ul>
          </article>
        );
      })}
    </section>
  );
}
