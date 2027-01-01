"use client";
import {
  type CSSProperties,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { useWords } from "@/components/language/Speak";
import { msg } from "@/lib/i18n/words";
import { isNight, onNightChange } from "@/lib/night";
import { states } from "@/lib/us-states";
import {
  BATCH,
  colors,
  createMap,
  TOTAL,
  type Counts,
  type MapDemo,
  type Paint,
} from "./engine";
import css from "./map.module.css";

const kinds = ["Clients", "Leads", "Prospects"].map(msg);
const paints: { id: Paint; label: string }[] = [
  { id: "territory", label: msg("Territory") },
  { id: "accounts", label: msg("Accounts") },
  { id: "type", label: msg("Type") },
];
const sum = (c: Counts) => c[0] + c[1] + c[2];

export default function Demo() {
  const { t, rich, number } = useWords();
  const canvas = useRef<HTMLCanvasElement>(null);
  const drawn = useRef<HTMLElement>(null);
  const time = useRef<HTMLElement>(null);
  const map = useRef<MapDemo>(null);
  const [counts, setCounts] = useState<Counts[]>([]);
  const [all, setAll] = useState(false);
  const [paint, setPaint] = useState<Paint>("territory");
  const [chosen, setChosen] = useState(-1);
  const night = useSyncExternalStore(onNightChange, isNight, () => false);

  // The map outlives a render, so it reads the current formatter from here
  const format = useRef(number);
  useEffect(() => {
    const made = createMap(canvas.current!, {
      // Written straight to the page, because this runs on every frame
      stats: ({ drawn: n, ms }) => {
        drawn.current!.textContent = format.current(n);
        time.current!.textContent = ms < 10 ? ms.toFixed(1) : ms.toFixed(0);
      },
      select: setChosen,
    });
    map.current = made;
    const id = setTimeout(() => setCounts(made.counts));
    return () => {
      clearTimeout(id);
      made.destroy();
    };
  }, []);

  const shown = counts.length
    ? chosen >= 0
      ? counts[chosen]
      : counts.reduce<Counts>(
          (a, c) => [a[0] + c[0], a[1] + c[1], a[2] + c[2]],
          [0, 0, 0],
        )
    : ([0, 0, 0] as Counts);
  const most = Math.max(1, ...shown);
  const swatch = colors(paint, night);

  return (
    <div>
      <div className={`gutter ${css.top}`}>
        <div
          className={css.pair}
          role="group"
          aria-label={t("Markers to draw")}
        >
          {[false, true].map((v) => (
            <button
              key={String(v)}
              type="button"
              aria-pressed={all === v}
              onClick={() => {
                setAll(v);
                map.current?.everything(v);
              }}
            >
              {v ? t("All at once") : t("{n} at a time", { n: BATCH })}
            </button>
          ))}
        </div>
        <p className={css.count}>
          {rich("{drawn} of {total} drawn, in {ms} ms", {
            drawn: <b ref={drawn}>0</b>,
            total: number(TOTAL),
            ms: <b ref={time}>0</b>,
          })}
        </p>
      </div>

      <div className={css.table}>
        <div className={css.sheet}>
          <canvas
            ref={canvas}
            tabIndex={0}
            role="application"
            aria-label={t(
              "Map of the United States with sales accounts. Use plus and minus to zoom and the arrow keys to move.",
            )}
          />
          <div className={css.zoom}>
            <button
              type="button"
              aria-label={t("Zoom in")}
              onClick={() => map.current?.zoom(1.7)}
            >
              +
            </button>
            <button
              type="button"
              aria-label={t("Zoom out")}
              onClick={() => map.current?.zoom(1 / 1.7)}
            >
              &minus;
            </button>
            <button
              type="button"
              className={css.whole}
              onClick={() => map.current?.reset()}
            >
              {t("Whole map")}
            </button>
          </div>
        </div>

        <div className={css.side}>
          <div>
            <p className="font-extrabold">{t("Colour by")}</p>
            <div className={css.pair} role="group" aria-label={t("Colour by")}>
              {paints.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={paint === p.id}
                  onClick={() => {
                    setPaint(p.id);
                    map.current?.paint(p.id);
                  }}
                >
                  {t(p.label)}
                </button>
              ))}
            </div>
            <div className={css.key}>
              <span>
                {paint === "accounts"
                  ? t("Fewer")
                  : paint === "type"
                    ? ""
                    : t("Six")}
              </span>
              {swatch.map((c, i) => (
                <span key={c} className={css.swatch}>
                  <i style={{ background: c }} />
                  {paint === "type" && t(kinds[i])}
                </span>
              ))}
              <span>
                {paint === "accounts"
                  ? t("More")
                  : paint === "territory"
                    ? t("territories")
                    : ""}
              </span>
            </div>
          </div>

          <div>
            <label className={css.pick}>
              <span className="sr-only">{t("State")}</span>
              <select
                value={chosen}
                onChange={(e) => map.current?.choose(+e.target.value)}
              >
                <option value={-1}>{t("Every state")}</option>
                {states.map(([name], i) => (
                  <option key={name} value={i}>
                    {t(name)}
                  </option>
                ))}
              </select>
            </label>
            <p>{t("{n} accounts", { n: number(sum(shown)) })}</p>
            <dl className={css.bars}>
              {kinds.map((k, i) => (
                <div
                  key={k}
                  style={{ "--part": shown[i] / most } as CSSProperties}
                >
                  <dt>{t(k)}</dt>
                  <dd>{number(shown[i])}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
