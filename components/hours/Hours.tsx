"use client";
import { MoveHorizontal } from "lucide-react";
import {
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  useRef,
  useState,
} from "react";
import {
  cities,
  cityOf,
  compare,
  DAY,
  FROM,
  type Span,
  TO,
  total,
  visitorZone,
} from "./time";
import { useWords } from "@/components/language/Speak";
import { useMinute } from "./useMinute";
import css from "./hours.module.css";

const EARLIEST = 6;
const LATEST = 12;
const starts = Array.from(
  { length: (LATEST - EARLIEST) * 2 + 1 },
  (_, i) => EARLIEST + i / 2,
);

const place = ([a, b]: Span) =>
  ({ "--a": a / 24, "--w": (b - a) / 24 }) as CSSProperties;

export default function Hours() {
  const { t, rich, list, clock, length } = useWords();
  const minute = useMinute();
  const [picked, setPicked] = useState<string>();
  const [start, setStart] = useState(9);
  const [dragging, setDragging] = useState(false);
  const grab = useRef({ x: 0, start: 9, wide: 1 });

  const here = minute ? visitorZone() : "Europe/London";
  const zone = picked ?? here;
  const known = cities.some((c) => c[1] === here);
  const day = compare(zone, new Date(minute * 60000));
  const shared = day.shared(start);
  const [amount, unit] = length(total(shared));
  const spans = (to: (h: number) => number) =>
    list(
      shared.map(([a, b]) =>
        t("{from} to {to}", { from: clock(to(a)), to: clock(to(b)) }),
      ),
    );
  const awake = day.delhi >= FROM && day.delhi < TO;

  // When little is shared, find the smallest change that helps most
  const better = starts
    .filter((s) => s >= 7)
    .sort((a, b) => Math.abs(a - start) - Math.abs(b - start))
    .reduce((best, s) =>
      total(day.shared(s)) > total(day.shared(best)) ? s : best,
    );
  const gain = total(day.shared(better)) - total(shared);

  const move = (to: number) =>
    setStart(Math.max(EARLIEST, Math.min(LATEST, Math.round(to * 2) / 2)));
  const onKeyDown = (e: KeyboardEvent) => {
    const to = {
      ArrowLeft: start - 0.5,
      ArrowDown: start - 0.5,
      ArrowRight: start + 0.5,
      ArrowUp: start + 0.5,
      Home: EARLIEST,
      End: LATEST,
    }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    move(to);
  };
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const wide = e.currentTarget.parentElement!.clientWidth;
    grab.current = { x: e.clientX, start, wide };
    setDragging(true);
  };
  const onPointerMove = (e: PointerEvent) => {
    if (!dragging) return;
    const g = grab.current;
    move(g.start + ((e.clientX - g.x) / g.wide) * 24);
  };
  const drop = () => setDragging(false);

  return (
    <div data-needs-script className={minute ? css.tool : css.unset}>
      <div className={css.top}>
        <label className={css.pick}>
          <span>{t("Where you are")}</span>
          <select value={zone} onChange={(e) => setPicked(e.target.value)}>
            {!known && <option value={here}>{t(cityOf(here))}</option>}
            {cities.map(([name, z]) => (
              <option key={z} value={z}>
                {t(name)}
              </option>
            ))}
          </select>
        </label>
        <p className={css.total} aria-live="polite">
          <b className="display">{amount}</b>
          <span>
            {unit}
            <br />
            {t("together")}
          </span>
        </p>
      </div>

      <div className={css.chart} data-dragging={dragging || undefined}>
        <p className={css.name}>
          {rich("{who}, {from} to {to}", {
            who: <b>{t("You")}</b>,
            from: clock(start),
            to: clock(start + DAY),
          })}
        </p>
        {/* Time runs left to right in every language */}
        <div className={css.lanes} dir="ltr">
          <div
            className={css.you}
            style={place([start, start + DAY])}
            role="slider"
            tabIndex={0}
            aria-label={t("When your day starts")}
            aria-valuemin={EARLIEST}
            aria-valuemax={LATEST}
            aria-valuenow={start}
            aria-valuetext={`${clock(start)}, ${amount} ${unit} ${t("together")}`}
            onKeyDown={onKeyDown}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={drop}
            onPointerCancel={drop}
          >
            <MoveHorizontal aria-hidden size={26} strokeWidth={2.75} />
            <span className={css.drag}>{t("Drag your day")}</span>
          </div>
          {day.mine.map((s, i) => (
            <div key={i} className={css.me} style={place(s)} />
          ))}
          {shared.map((s, i) => (
            <div key={i} className={css.both} style={place(s)} />
          ))}
          <div className={css.now} style={place([day.now, day.now])}>
            <span data-late={day.now > 17 || undefined}>
              {t("Now, {time}", { time: clock(day.now) })}
            </span>
          </div>
        </div>
        <div className={css.ticks} dir="ltr" aria-hidden>
          {[0, 6, 12, 18, 24].map((h) => (
            <span key={h}>{clock(h)}</span>
          ))}
        </div>
        <p className={css.name}>
          {rich("{who}, {from} to {to} in Delhi", {
            who: <b>{t("Me")}</b>,
            from: clock(FROM),
            to: clock(TO),
          })}
        </p>
      </div>

      <div className={css.foot}>
        <p>
          {shared.length
            ? t("We share {yours} your time. That's {mine} for me.", {
                yours: spans((h) => h),
                mine: spans(day.toDelhi),
              })
            : t("Our days miss each other like this. Move yours and see.")}
          {total(shared) < 4 && gain >= 1 && (
            <button type="button" className="link" onClick={() => move(better)}>
              {t("Start at {time} and get {length}", {
                time: clock(better),
                length: length(total(day.shared(better))).join(" "),
              })}
            </button>
          )}
        </p>
        <p>
          {t("It’s {time} in Delhi.", { time: clock(day.delhi) })}{" "}
          {t(awake ? "That's inside my hours." : "I'm back from 7am.")}
        </p>
      </div>
    </div>
  );
}
