"use client";
import { useEffect, useRef, useState } from "react";
import { useWords } from "@/components/language/Speak";
import { msg } from "@/lib/i18n/words";
import type { SkillId } from "./skills-data";
import StateMap from "./StateMap";
import css from "./skills.module.css";

/** Made-up orders for one week */
const online = [18, 24, 21, 30, 38, 52, 44];
const shop = [12, 9, 14, 16, 22, 35, 31];
const channels = ["All", "Online", "Shop"].map(msg);
const places = [
  [msg("Austin"), "Texas"],
  [msg("Seattle"), "Washington"],
  [msg("Chicago"), "Illinois"],
  [msg("Denver"), "Colorado"],
  [msg("Atlanta"), "Georgia"],
  [msg("Phoenix"), "Arizona"],
];
/** The same week by the hour, for when there is no chart */
const hours = Array.from({ length: 84 }, (_, i) => {
  const d = Math.floor(i / 12);
  return Math.max(
    0,
    Math.round(((online[d] + shop[d]) / 12) * (1 + Math.sin(i * 2.4) * 0.7)),
  );
});
const PIECES = 5;

const calm = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** A small working product. Each missing skill breaks it in its own way. */
export default function Screen({ off }: { off: Set<SkillId> }) {
  const words = useWords();
  const { t, rich } = words;
  const days = words.days();
  const [channel, setChannel] = useState("All");
  const [extra, setExtra] = useState(0);
  const [arrived, setArrived] = useState(PIECES);
  const root = useRef<HTMLDivElement>(null);
  const slow = off.has("speed");
  const live = !off.has("live");

  // Orders keep coming in, but only while someone can see them
  useEffect(() => {
    if (!live || calm()) return;
    let id: ReturnType<typeof setInterval>;
    const seen = new IntersectionObserver(([e]) => {
      clearInterval(id);
      if (e.isIntersecting)
        id = setInterval(() => setExtra((n) => (n + 1) % 40), 3500);
    });
    seen.observe(root.current!);
    return () => {
      clearInterval(id);
      seen.disconnect();
    };
  }, [live]);

  // Without speed, the pieces turn up one at a time
  useEffect(() => {
    if (!slow) return;
    const ids = Array.from({ length: PIECES + 1 }, (_, i) =>
      setTimeout(() => setArrived(i), i * 750),
    );
    return () => ids.forEach(clearTimeout);
  }, [slow, channel]);
  const here = (piece: number) => !slow || arrived >= piece;

  const rows = days.map((_, i) => {
    const o = online[i] + (i === 6 ? extra : 0);
    return channel === "All" ? o + shop[i] : channel === "Online" ? o : shop[i];
  });
  const most = Math.max(...rows);
  const total = rows.reduce((a, b) => a + b, 0);
  const [city, state] = places[extra % places.length];
  // Where each new order came from. The shop's own numbers don't move.
  const fresh =
    channel === "Shop"
      ? []
      : Array.from(
          { length: extra },
          (_, i) => places[(i + 1) % places.length][1],
        );
  const broken = off.has("testing");

  if (off.size === 7)
    return (
      <div ref={root} className={`${css.screen} ${css.blank}`}>
        <p className="display">
          {rich("This is why you hire a {kind} developer.", {
            kind: <span className="whitespace-nowrap">{t("front-end")}</span>,
          })}
        </p>
      </div>
    );

  // Without React there is nothing to draw: this is all the browser gets
  if (off.has("react"))
    return (
      <div ref={root} className={`${css.screen} ${css.blank}`}>
        <pre className={css.empty}>
          {'<body>\n  <div id="root">\n  </div>\n</body>'}
        </pre>
      </div>
    );

  // Without design, the page drops every class and falls back to the browser
  const raw = off.has("design");
  const dayName = (i: number) => (broken && i === 3 ? days[2] : days[i]);
  const c = (name: string) => (raw ? undefined : name);

  return (
    <div
      ref={root}
      className={`${css.screen} ${off.has("access") ? css.faint : ""} ${raw ? css.raw : ""}`}
    >
      <div className={c(css.head)}>
        <h3 className={c(css.title)}>{t("Orders this week")}</h3>
        <div
          className={c(css.tabs)}
          role="group"
          aria-label={t("Show orders from")}
        >
          {channels.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={channel === name}
              onClick={() => setChannel(name)}
            >
              {t(name)}
            </button>
          ))}
        </div>
      </div>

      <div className={c(`${css.body} ${off.has("data") ? css.wall : ""}`)}>
        <div className={c(css.left)}>
          {here(3) && (
            <p className={c(css.sum)}>
              {rich("{n} orders", { n: <b>{broken ? "NaN" : total}</b> })}
            </p>
          )}
          {here(2) && !off.has("data") && !raw && (
            <ul className={css.bars}>
              {rows.map((n, i) => (
                <li key={days[i]}>
                  <b>{n}</b>
                  <i style={{ height: `${(n / most) * 100}%` }} />
                  <span>{dayName(i)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        {/* A chart needs no CSS to draw, only to look good */}
        {here(2) && !off.has("data") && raw && (
          <svg
            viewBox="0 0 700 440"
            width="46%"
            role="img"
            aria-label={t("Orders by day")}
          >
            {rows.map((n, i) => (
              <g key={days[i]}>
                <rect
                  x={i * 100 + 8}
                  y={390 - (n / most) * 340}
                  width={84}
                  height={(n / most) * 340}
                />
                <text
                  x={i * 100 + 50}
                  y={380 - (n / most) * 340}
                  textAnchor="middle"
                  fontSize={28}
                >
                  {n}
                </text>
                <text
                  x={i * 100 + 50}
                  y={424}
                  textAnchor="middle"
                  fontSize={28}
                >
                  {dayName(i)}
                </text>
              </g>
            ))}
          </svg>
        )}
        {here(4) && !off.has("data") && (
          <StateMap
            plain={raw}
            total={total}
            fresh={fresh}
            shift={channels.indexOf(channel)}
            lit={live ? state : undefined}
          />
        )}
        {here(2) && off.has("data") && (
          <p className={c(css.numbers)}>{hours.join(" ")}</p>
        )}
      </div>

      {here(5) ? (
        <p className={c(css.feed)} data-live={live || undefined}>
          {live
            ? t("New order from {city}", { city: t(city) })
            : t("Last updated yesterday")}
        </p>
      ) : (
        <p className={c(css.feed)}>{t("Loading…")}</p>
      )}
    </div>
  );
}
