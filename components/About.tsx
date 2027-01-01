import type { CSSProperties } from "react";
import Image, { type StaticImageData } from "next/image";
import type { Lang } from "@/lib/i18n/languages";
import { getWords } from "@/lib/i18n/server";
import { msg } from "@/lib/i18n/words";
import Reveal from "./Reveal";
import Hours from "./hours/Hours";

/**
 * Still to come from Manan. Both stay hidden until they are filled in:
 *   photo  import it from "@/public/manan.jpg" and assign it here
 *   notes  two or three true things that are not on the resume
 */
const photo = null as StaticImageData | null;
const notes: string[] = [];

const strip = { "--btn": "#ffc72e", "--on-btn": "#0e0e12" } as CSSProperties;

const facts = [
  { big: "5+", small: msg("years of front-end work, all of it remote") },
  { big: "8.4", small: msg("GPA, B.Tech in Computer Science") },
  {
    big: msg("Q1 2022"),
    small: msg(
      "Best Front-End Developer at Alagzoo Softwares, recognized by clients and auditors",
    ),
  },
];

export default function About({ lang }: { lang: Lang }) {
  const { t } = getWords(lang);
  return (
    <section
      id="about"
      className="bg-ink text-white gutter py-28 md:py-44 overflow-clip"
    >
      <Reveal>
        <h2 className="display text-[calc(min(9vw,200px)*var(--fit,1))]" style={strip}>
          <span className="block">{t("Based in Delhi,")} </span>
          <span className="strip whitespace-nowrap mt-[0.1em] ms-[0.12em]">
            {t("built for remote")}
          </span>
        </h2>
      </Reveal>
      <p className="punch mt-10 md:mt-16 max-w-[27em]">
        {t(
          "I can work any time from 7am to 11pm in Delhi. Here is how much of your day that covers.",
        )}
      </p>
      <div className="mt-16 md:mt-28">
        <Hours />
      </div>
      {photo && (
        <Image
          src={photo}
          alt="Abdul Manan Malik"
          sizes="(max-width: 900px) 100vw, 66vw"
          className="mt-16 md:mt-28 md:ms-[33vw] w-screen max-w-none h-auto"
        />
      )}
      <div className="mt-24 md:mt-44">
        <p className="punch max-w-[27em]">
          {t(
            "I turn complicated requirements into web apps that are clean, fast and easy to maintain.",
          )}
        </p>
        {notes.map((n) => (
          <p key={n} className="mt-6 max-w-[48ch]">
            {n}
          </p>
        ))}
        <a
          href="mailto:malikmanan97@gmail.com"
          className="btn mt-8"
          style={strip}
        >
          {t("Email me")}
        </a>
      </div>
      <ul className="mt-16 md:mt-24 grid md:grid-cols-3 gap-x-[3vw] gap-y-8">
        {facts.map((f) => (
          <li key={f.small}>
            <b className="display block whitespace-nowrap text-[clamp(44px,5.4vw,112px)]">
              {t(f.big)}
            </b>
            <span className="mt-3 block max-w-[28ch]">{t(f.small)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
