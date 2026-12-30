"use client";
import { useEffect, useRef, useState } from "react";
import type { SkillId } from "./skills";
import css from "./skills.module.css";

/** Made-up orders for one week */
const online = [18, 24, 21, 30, 38, 52, 44];
const shop = [12, 9, 14, 16, 22, 35, 31];
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const channels = ["All", "Online", "Shop"] as const;
const places = ["Pune", "Leeds", "Austin", "Jakarta", "Berlin", "Delhi"];
/** The same week by the hour, for when there is no chart */
const hours = Array.from({ length: 84 }, (_, i) => {
  const d = Math.floor(i / 12);
  return Math.max(
    0,
    Math.round(((online[d] + shop[d]) / 12) * (1 + Math.sin(i * 2.4) * 0.7)),
  );
});
const PIECES = 4;

const calm = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** A small working product. Each missing skill breaks it in its own way. */
export default function Screen({ off }: { off: Set<SkillId> }) {
  const [channel, setChannel] = useState<(typeof channels)[number]>("All");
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
  const broken = off.has("testing");

  if (off.size === 7)
    return (
      <div ref={root} className={`${css.screen} ${css.blank}`}>
        <p className="display">
          This is why you hire a{" "}
          <span className="whitespace-nowrap">front-end</span> developer.
        </p>
      </div>
    );

  // Without design, the page drops every class and falls back to the browser
  const raw = off.has("design");
  const c = (name: string) => (raw ? undefined : name);

  return (
    <div
      ref={root}
      className={`${css.screen} ${off.has("access") ? css.faint : ""} ${raw ? css.raw : ""}`}
    >
      <div className={c(css.head)}>
        <h3 className={c(css.title)}>Orders this week</h3>
        <div className={c(css.tabs)} role="group" aria-label="Show orders from">
          {channels.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={channel === name}
              onClick={() => !off.has("react") && setChannel(name)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      {here(3) && (
        <p className={c(css.sum)}>
          <b>{broken ? "NaN" : total}</b> orders
        </p>
      )}

      {here(2) &&
        (off.has("data") ? (
          <p className={c(css.numbers)}>{hours.join(" ")}</p>
        ) : (
          <ul className={c(css.bars)}>
            {rows.map((n, i) => {
              const day = broken && i === 3 ? "Wed" : days[i];
              return raw ? (
                <li key={days[i]}>
                  {day}: {n}
                </li>
              ) : (
                <li key={days[i]}>
                  <b>{n}</b>
                  <i style={{ height: `${(n / most) * 100}%` }} />
                  <span>{day}</span>
                </li>
              );
            })}
          </ul>
        ))}

      {here(4) ? (
        <p className={c(css.feed)} data-live={live || undefined}>
          {live
            ? `New order from ${places[extra % places.length]}`
            : "Last updated yesterday"}
        </p>
      ) : (
        <p className={c(css.feed)}>Loading…</p>
      )}
    </div>
  );
}
