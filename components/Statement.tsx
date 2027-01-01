import type { Lang } from "@/lib/i18n/languages";
import { getWords } from "@/lib/i18n/server";
import { msg } from "@/lib/i18n/words";
import Rows from "./Rows";

const promises = [
  {
    claim: msg("Quick to load."),
    proof: msg("One sales map went from 60 seconds to 10."),
  },
  {
    claim: msg("Clear to read."),
    proof: msg("34 provinces, one government dashboard."),
  },
  { claim: msg("Usable by everyone."), proof: msg("Built to WCAG 2.1 AA.") },
];

/** What I do, shown at the scale I do it. */
export default function Statement({ lang }: { lang: Lang }) {
  const { t } = getWords(lang);
  return (
    <section className="heat pt-24 md:pt-32 overflow-clip min-h-[100svh] flex flex-col justify-between">
      <div className="gutter">
        <h2 className="display text-[clamp(42px,8.4vw,176px)]">
          {t("Real data slows dashboards down.")}{" "}
          <span className="strip mt-[0.1em] ms-[0.12em]">{t("Not mine.")}</span>
        </h2>
        <ul className="mt-14 md:mt-[7vw] grid md:grid-cols-3 gap-x-[3vw] gap-y-8">
          {promises.map((p) => (
            <li key={p.claim}>
              <p className="display ms-0! tracking-[-0.045em]! leading-[0.95]! text-[clamp(32px,3.5vw,72px)]">
                {t(p.claim)}
              </p>
              <p className="mt-3 max-w-[26ch]">{t(p.proof)}</p>
            </li>
          ))}
        </ul>
      </div>
      <Rows />
    </section>
  );
}
