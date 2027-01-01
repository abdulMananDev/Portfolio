import type { Lang } from "@/lib/i18n/languages";
import { getWords } from "@/lib/i18n/server";
import Reveal from "../Reveal";
import TakeAway from "./TakeAway";
import css from "./skills.module.css";

export default function Skills({ lang }: { lang: Lang }) {
  const { t } = getWords(lang);
  return (
    <TakeAway
      heading={
        <Reveal>
          <h2 className={`display ${css.heading}`}>
            <span className="block">{t("What I work with.")} </span>
            <span
              data-needs-script
              className={`strip whitespace-nowrap mt-[0.16em] ms-[0.12em] ${css.strip}`}
            >
              <span>{t("Take one away.")}</span>
            </span>
          </h2>
        </Reveal>
      }
    />
  );
}
