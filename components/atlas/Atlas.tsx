"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useWords } from "@/components/language/Speak";
import { isNight, onNightChange } from "@/lib/night";
import { projects } from "@/lib/projects";
import { skin } from "@/lib/skin";
import { createLand, createPaper, type Scatter } from "./gl";
import { layoutFor } from "./islands";
import type { Relief } from "./relief.worker";
import ProjectArt from "../ProjectArt";
import Punch from "../Punch";
import css from "./atlas.module.css";

type Stage = "loose" | "fixed" | "sorting" | "map" | "plain";
type Controls = {
  amount: (v: number) => void;
  optimize: () => void;
  sort: () => void;
  scatter: () => void;
  open: (k: number) => void;
  pause: (on: boolean) => void;
};

/** The map waits for the first view of the page, but only once per visit */
let started = false;

const START = 27;

/**
 * The opening screen. Loose paper is drawn one call at a time until the page
 * really does slow down; Optimize draws the same paper in a single call, then
 * sorts it into a map of the projects.
 */
export default function Atlas() {
  const { t, rich, to, number } = useWords();
  const root = useRef<HTMLElement>(null);
  const landCanvas = useRef<HTMLCanvasElement>(null);
  const paperCanvas = useRef<HTMLCanvasElement>(null);
  const words = useRef<HTMLDivElement>(null);
  const labels = useRef<HTMLUListElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const controls = useRef<Controls | null>(null);
  const [stage, setStage] = useState<Stage>("loose");
  const [amount, setAmount] = useState(START);
  const [count, setCount] = useState(0);
  const [fps, setFps] = useState(0);
  const [focus, setFocus] = useState(-1);
  const [paused, setPaused] = useState(false);
  // Goes up when the screen turns between wide and tall, which needs a new map
  const [turn, setTurn] = useState(0);
  const [awake, setAwake] = useState(started);
  const kept = useRef({ stage: "loose" as Stage, focus: -1, amount: START });

  useEffect(() => {
    if (started) return;
    const start = () => {
      started = true;
      setAwake(true);
    };
    // Safari has no idle callback
    if (!window.requestIdleCallback) {
      const id = setTimeout(start, 200);
      return () => clearTimeout(id);
    }
    const id = requestIdleCallback(start, { timeout: 800 });
    return () => cancelIdleCallback(id);
  }, []);

  useEffect(() => {
    if (!awake) return;
    const host = root.current!;
    const layout = layoutFor(host.clientWidth, host.clientHeight);
    const max = layout.tall ? 16000 : 40000;
    const land = createLand(landCanvas.current!, layout);
    const paper = land && createPaper(paperCanvas.current!, max);
    if (!land || !paper) {
      const id = setTimeout(() => setStage("plain"));
      return () => clearTimeout(id);
    }

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const box = { w: host.clientWidth, h: host.clientHeight };
    const size = () => box;
    const wholeMap = () => {
      const a = size().w / size().h;
      return layout.tall ? Math.min(1, a / 0.56) : Math.min(1, a / 1.66);
    };
    const s: Scatter = {
      ...box,
      x: 0,
      y: 0,
      zoom: wholeMap(),
      tiltX: 0,
      tiltY: 0,
      rise: 0,
      focus: -1,
      sharp: 1,
      night: +isNight(),
      t: 3,
      count: 0,
      size: 0,
      sort: 0,
      batched: false,
      mouseX: 9,
      mouseY: 9,
      hole: [0, 0],
      holeSize: [0.5, 0.3],
    };
    const goal = { x: 0, y: 0, zoom: s.zoom, tiltX: 0, tiltY: 0 };
    const mouse = { x: 9, y: 9 };
    const before = { ...kept.current };
    const sorted = before.stage === "map" || before.stage === "sorting";
    let now: Stage = before.stage;
    let sortStart = 0;
    let landed = false;
    let wantSort = false;
    let stopped = false;
    let frame = 0;
    let last = 0;
    let frames = 0;
    let mark = 0;
    let visible = false;
    let shown = false;
    let placed = "";
    let timer: ReturnType<typeof setTimeout> | undefined;

    const go = (to: Stage) => {
      now = kept.current.stage = to;
      setStage(to);
    };
    const clearing = () => {
      if (!words.current) return;
      const { w, h } = size();
      const top = host.getBoundingClientRect().top;
      const b = words.current.getBoundingClientRect();
      const half = h / 2;
      s.hole = [
        (b.left + b.width / 2 - w / 2) / half,
        (half - (b.top - top) - b.height / 2) / half,
      ];
      s.holeSize = [
        b.width / 2 / half + 0.1,
        b.height / 2 / half + (layout.tall ? 0.07 : 0.13),
      ];
    };
    const setPieces = (v: number) => {
      kept.current.amount = v;
      s.count = Math.round((300 * (max / 300) ** (v / 100)) / 10) * 10;
      s.size = (layout.tall ? 0.036 : 0.042) * (900 / s.count) ** 0.22;
      setCount(s.count);
      wake();
    };
    const openIsland = (k: number) => {
      s.focus = kept.current.focus = k;
      setFocus(k);
      const i = layout.islands[k];
      if (!i) Object.assign(goal, { x: 0, y: 0, zoom: wholeMap() });
      else {
        const { w, h } = size();
        const zoom = wholeMap() * (layout.tall ? 1.9 : 1.6);
        Object.assign(goal, {
          zoom,
          x: i.x + (layout.tall ? 0 : ((w / h) * 0.36) / zoom),
          y: i.y - (layout.tall ? 0.5 / zoom : 0),
        });
      }
      wake();
    };
    const sort = () => {
      wantSort = true;
      s.batched = true;
      if (!landed || sortStart) return;
      sortStart = performance.now();
      wake();
    };

    const paint = () => {
      const drawn = land.draw(s);
      paper.draw(s);
      if (drawn && !shown) {
        shown = true;
        landCanvas.current?.classList.add(css.ready);
      }
      const { w, h } = size();
      const place = [w, h, s.x, s.y, s.zoom].join();
      if (place === placed) return;
      placed = place;
      for (const [k, el] of [...labels.current!.children].entries()) {
        const i = layout.islands[k];
        (el as HTMLElement).style.transform =
          `translate(-50%,-50%) translate(${w / 2 + ((i.x - s.x) * s.zoom * h) / 2}px,${h / 2 - ((i.y - s.y) * s.zoom * h) / 2}px)`;
      }
    };
    const tick = (time: number) => {
      const dt = Math.min(time - last, 100) / 1000;
      last = time;
      if (!still && !stopped) s.t += dt;
      const k = still ? 1 : 1 - Math.exp(-dt * 4.5);
      let moving = false;
      for (const n of ["x", "y", "zoom", "tiltX", "tiltY"] as const) {
        s[n] += (goal[n] - s[n]) * k;
        if (Math.abs(goal[n] - s[n]) < 2e-4) s[n] = goal[n];
        else moving = true;
      }
      const follow = Math.min(1, k * 2.5);
      s.mouseX += (mouse.x - s.mouseX) * follow;
      s.mouseY += (mouse.y - s.mouseY) * follow;
      if (sortStart) {
        const v = still ? 1 : Math.min(1, (time - sortStart) / 3200);
        s.sort = v;
        const r = Math.max(0, (v - 0.18) / 0.82);
        s.rise = r * r * (3 - 2 * r);
        if (v === 1) {
          sortStart = 0;
          wantSort = false;
          go("map");
        } else {
          moving = true;
          if (now !== "sorting") go("sorting");
        }
      }
      paint();
      frames++;
      if (time - mark > 500) {
        const f = Math.round((frames * 1000) / (time - mark));
        setFps(f);
        // Trade sharpness for smoothness, but only once the work is batched
        if (s.batched && f < 45) s.sharp = Math.max(0.5, s.sharp * 0.8);
        frames = 0;
        mark = time;
      }
      const drifting = s.sort < 1 && !still && !stopped;
      frame =
        visible && (moving || drifting || sortStart || (landed && !shown))
          ? requestAnimationFrame(tick)
          : 0;
    };
    function wake() {
      if (frame || !visible) return;
      last = mark = performance.now();
      frames = 0;
      frame = requestAnimationFrame(tick);
    }

    const worker = new Worker(new URL("./relief.worker.ts", import.meta.url), {
      type: "module",
    });
    worker.onmessage = (e: MessageEvent<Relief>) => {
      land.setRelief(e.data);
      paper.setLandings(e.data.landings);
      landed = true;
      worker.terminate();
      if (wantSort) sort();
      wake();
    };
    worker.postMessage({ layout, scraps: max });

    const onMove = (e: PointerEvent) => {
      const { w, h } = size();
      const b = host.getBoundingClientRect();
      mouse.x = (e.clientX - b.left - w / 2) / (h / 2);
      mouse.y = (h / 2 - (e.clientY - b.top)) / (h / 2);
      if (s.mouseX === 9) {
        s.mouseX = mouse.x;
        s.mouseY = mouse.y;
      }
      if (!still && e.pointerType === "mouse") {
        goal.tiltX = -mouse.x * 0.7;
        goal.tiltY = -mouse.y * 0.7;
      }
      wake();
    };
    const onLeave = () => {
      mouse.x = mouse.y = 9;
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && now === "map" && s.focus >= 0) openIsland(-1);
    };
    const onResize = () => {
      box.w = s.w = host.clientWidth;
      box.h = s.h = host.clientHeight;
      const { w, h } = size();
      if (h > w !== layout.tall) return setTurn((n) => n + 1);
      clearing();
      openIsland(s.focus);
      s.zoom = goal.zoom;
    };
    const seen = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) wake();
    });
    const resized = new ResizeObserver(onResize);

    controls.current = {
      amount: setPieces,
      optimize: () => {
        s.batched = true;
        go("fixed");
        wake();
        timer = setTimeout(sort, 2400);
      },
      sort: () => {
        clearTimeout(timer);
        sort();
      },
      scatter: () => {
        openIsland(-1);
        s.sort = s.rise = 0;
        s.batched = false;
        s.sharp = 1;
        go("loose");
        wake();
      },
      open: openIsland,
      pause: (on) => {
        stopped = on;
        wake();
      },
    };

    // Painted at once, so the page change captures the right sky
    const unwatch = onNightChange(() => {
      s.night = +isNight();
      paint();
    });

    setPieces(before.amount);
    if (sorted) {
      Object.assign(s, { sort: 1, rise: 1, batched: true });
      go("map");
      openIsland(before.focus);
      Object.assign(s, goal);
    } else if (before.stage === "fixed") controls.current.optimize();
    clearing();
    document.fonts.ready.then(clearing);
    seen.observe(host);
    resized.observe(host);
    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerleave", onLeave);
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(frame);
      visible = false;
      clearTimeout(timer);
      unwatch();
      worker.terminate();
      seen.disconnect();
      resized.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("keydown", onKey);
    };
  }, [turn, awake]);

  // Keyboard focus follows the panel: in when an island opens, back to its name after
  const lastFocus = useRef(-1);
  useEffect(() => {
    if (focus >= 0) panel.current?.focus({ preventScroll: true });
    else if (stage === "map" && lastFocus.current >= 0)
      labels.current
        ?.querySelectorAll("button")
        [lastFocus.current]?.focus({ preventScroll: true });
    lastFocus.current = focus;
  }, [focus, stage]);

  const open = projects[focus];
  const early = stage === "loose" || stage === "fixed";

  return (
    <section
      ref={root}
      className={css.atlas}
      data-stage={stage}
      data-near={focus >= 0}
    >
      <canvas
        key={`land-${turn}`}
        ref={landCanvas}
        className={css.land}
        aria-hidden="true"
      />
      <canvas
        key={`paper-${turn}`}
        ref={paperCanvas}
        className={css.paper}
        aria-hidden="true"
      />

      <div
        ref={words}
        className={css.words}
        inert={!early && stage !== "plain"}
      >
        <h1 className="display">
          <span className="block">{t("I make heavy")} </span>
          <span className="block">{t("data feel light.")}</span>
        </h1>
        <p>
          {stage === "fixed" ? (
            t(
              "Same {n} pieces. The browser was handed one job for each, every frame. Now it gets a single one.",
              { n: number(count) },
            )
          ) : (
            <>
              {t("I’m Abdul Manan Malik, a senior front-end developer.")}
              {stage !== "plain" && (
                <span data-needs-script>
                  {" "}
                  {t(
                    "Every scrap of paper here is live. Keep adding more until this page struggles, then fix it.",
                  )}
                </span>
              )}
            </>
          )}
        </p>
      </div>

      <div className={css.bench} inert={!early} data-needs-script>
        <label className={css.amount}>
          <span>{rich("{n} pieces", { n: <b>{number(count)}</b> })}</span>
          <input
            type="range"
            min={0}
            max={100}
            value={amount}
            disabled={stage === "fixed"}
            aria-valuetext={t("{n} pieces", { n: number(count) })}
            onChange={(e) => {
              setAmount(+e.target.value);
              controls.current?.amount(+e.target.value);
            }}
          />
        </label>
        <p className={css.fps} data-bad={fps > 0 && fps < 30}>
          {rich("{n} frames a second", { n: <b>{fps || "–"}</b> })}
        </p>
        <button
          type="button"
          className={css.quiet}
          aria-pressed={paused}
          onClick={() => {
            setPaused(!paused);
            controls.current?.pause(!paused);
          }}
        >
          {t(paused ? "Play" : "Pause")}
        </button>
        <button
          type="button"
          className={css.quiet}
          onClick={() => controls.current?.sort()}
        >
          {t("Skip to my work")}
        </button>
        <button
          type="button"
          className={css.fix}
          onClick={() =>
            stage === "loose" ? controls.current?.optimize() : undefined
          }
        >
          {t(stage === "fixed" ? "Optimized" : "Optimize")}
        </button>
      </div>

      <div className={css.key} inert={stage !== "map" || focus >= 0}>
        <h2 className="display">{t("Pick an island.")}</h2>
        <p>{t("Six projects, one map. Or keep scrolling.")}</p>
        <button
          type="button"
          className="btn"
          onClick={() => controls.current?.scatter()}
        >
          {t("Scatter it again")}
        </button>
      </div>

      <ul ref={labels} className={css.labels} inert={stage !== "map"}>
        {projects.map((p, k) => (
          <li key={p.slug} data-open={k === focus}>
            <button
              type="button"
              aria-expanded={k === focus}
              lang="en"
              className="skin"
              style={skin([p.bg, p.fg], p.night.bg)}
              onClick={() => controls.current?.open(k)}
            >
              {p.title}
            </button>
          </li>
        ))}
      </ul>

      {open && stage === "map" && (
        <div
          ref={panel}
          key={open.slug}
          tabIndex={-1}
          data-art-area
          role="group"
          aria-label={open.title}
          className={`skin ${css.panel}`}
          style={skin([open.bg, open.fg], open.night.bg, [
            open.accent,
            open.onAccent,
          ])}
        >
          <h2 lang="en" className="display">
            {open.title}
          </h2>
          <div className={css.picture}>
            <ProjectArt slug={open.slug} />
          </div>
          <div>
            <Punch lines={[t(open.punch[0]), t(open.punch[1])]} />
            <p className="mt-4 max-w-[40ch]">{t(open.description)}</p>
            <Link href={to(`/work/${open.slug}`)} className="btn mt-5">
              {t("Read the case study")}
            </Link>
            <div className="mt-3 flex gap-6">
              <button
                type="button"
                className="link py-3 font-bold cursor-pointer"
                onClick={() =>
                  controls.current?.open((focus + 1) % projects.length)
                }
              >
                {t("Next island")}
              </button>
              <button
                type="button"
                className="link py-3 font-bold cursor-pointer"
                onClick={() => controls.current?.open(-1)}
              >
                {t("Whole map")}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
