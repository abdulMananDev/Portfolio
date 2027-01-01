"use client";
import { useEffect, useRef } from "react";
import { useWords } from "@/components/language/Speak";
import { msg } from "@/lib/i18n/words";
import { useSeen } from "./useSeen";
import css from "./jobs.module.css";

/** Sixty tiles per map. Played ten times faster than life. */
const TILES = 60;
const lanes = [
  { name: msg("Before"), seconds: 60 },
  { name: msg("After"), seconds: 10 },
];

export default function Race() {
  const { t, rich } = useWords();
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  const show = (seconds: number) => {
    ref.current
      ?.querySelectorAll<HTMLElement>("[data-lane]")
      .forEach((el, i) => {
        const total = lanes[i].seconds;
        const now = Math.min(seconds, total);
        el.querySelector("b")!.textContent = String(Math.floor(now));
        el.dataset.done = String(now >= total);
        const on = Math.floor((now / total) * TILES);
        [...el.querySelector("[data-tiles]")!.children].forEach((tile, k) =>
          tile.toggleAttribute("data-on", k < on),
        );
      });
  };
  const run = () => {
    cancelAnimationFrame(frame.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return show(60);
    const from = performance.now();
    const tick = (ms: number) => {
      const seconds = Math.max(0, ms - from) / 100;
      show(seconds);
      if (seconds < 60) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  };
  useSeen(ref, () => show(0), run);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  return (
    <div>
      <div
        ref={ref}
        role="img"
        aria-label={t(
          "Two maps loading side by side. The old one takes 60 seconds, the new one 10.",
        )}
        className={css.race}
      >
        {lanes.map((lane) => (
          <div key={lane.name} data-lane data-done="true" className={css.lane}>
            <p>
              <span>{t(lane.name)}</span>
              <span className={css.clock}>
                {rich("{n} seconds", { n: <b>{lane.seconds}</b> })}
              </span>
            </p>
            <div data-tiles className={css.tiles}>
              {Array.from({ length: TILES }, (_, i) => (
                <i key={i} data-on="" />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className={css.under}>
        <button type="button" className="btn" onClick={run} data-needs-script>
          {t("Run it again")}
        </button>
        <p>{t("Shown at ten times the real speed.")}</p>
      </div>
    </div>
  );
}
