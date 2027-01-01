"use client";
import Link from "next/link";
import { useState } from "react";
import { useWords } from "@/components/language/Speak";
import { getProject } from "@/lib/projects";
import { skin } from "@/lib/skin";
import { icons } from "./icons";
import Screen from "./Screen";
import { daily, type SkillId, skills } from "./skills-data";
import css from "./skills.module.css";

export default function TakeAway({ heading }: { heading: React.ReactNode }) {
  const { t, rich, to } = useWords();
  const [off, setOff] = useState<Set<SkillId>>(new Set());
  const [last, setLast] = useState(skills[0]);
  // An empty page hides whatever else is missing, so the note explains that first
  const said = off.has("react") ? skills[0] : last;
  // The section wears the newest missing skill, and goes blue when all are back
  const newest = [...off].at(-1);
  const worn = skills.find((s) => s.id === newest) ?? skills[0];

  const flip = (id: SkillId) => {
    const next = new Set(off);
    if (!next.delete(id)) next.add(id);
    setOff(next);
    setLast(skills.find((s) => s.id === id)!);
  };

  return (
    <section
      id="skills"
      className={`skin gutter py-28 md:py-40 overflow-clip ${css.section}`}
      style={skin(worn.day, worn.night)}
    >
      {heading}
      <div data-needs-script className={css.play}>
        <div className={css.switches} role="group" aria-label={t("Skills")}>
          {skills.map((s) => (
            <button
              key={s.id}
              type="button"
              role="switch"
              aria-checked={!off.has(s.id)}
              onClick={() => flip(s.id)}
            >
              <span>{t(s.name)}</span>
              <i aria-hidden>
                <b>{t("On")}</b>
                <b>{t("Off")}</b>
              </i>
            </button>
          ))}
        </div>
        <div>
          <Screen off={off} />
          <div className={css.note}>
            <p className="punch" aria-live="polite">
              {off.size === skills.length
                ? t("All seven are gone. Switch one back on.")
                : t(off.has(said.id) ? said.off : said.on)}
            </p>
            <p>
              {said.seen.length > 0 && (
                <>
                  {rich("See it in {projects}.", {
                    projects: said.seen.map((slug, i) => (
                      <span key={slug}>
                        {i > 0 && ` ${t("and")} `}
                        <Link href={to(`/work/${slug}`)} className="link">
                          {getProject(slug)!.title}
                        </Link>
                      </span>
                    )),
                  })}{" "}
                </>
              )}
              {t("The orders are made up.")}
              {off.size > 0 && (
                <button
                  type="button"
                  className={`link ${css.reset}`}
                  onClick={() => {
                    setOff(new Set());
                    setLast(skills[0]);
                  }}
                >
                  {t("Put everything back")}
                </button>
              )}
            </p>
          </div>
        </div>
      </div>
      <dl className={css.cards}>
        {[...skills, daily].map((s) => {
          // The section wears one skill's colours, so its card swaps them
          const flipped = s.id === worn.id;
          const pair = (p: readonly [string, string]) =>
            flipped ? ([p[1], p[0]] as const) : p;
          return (
            <div
              key={s.id}
              className="skin"
              style={skin(pair(s.day), pair(s.night))}
            >
              <dt>
                {t(s.name)}
                <svg viewBox="0 0 64 64" aria-hidden>
                  {icons[s.id]}
                </svg>
              </dt>
              {s.tools.map((t) => (
                <dd key={t}>{t}</dd>
              ))}
            </div>
          );
        })}
      </dl>
    </section>
  );
}
