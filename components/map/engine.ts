import { isNight, onNightChange } from "@/lib/night";
import { states } from "@/lib/us-states";

/** Size of the drawing the outlines were made for */
const W = 975;
const H = 610;
export const TOTAL = 200_000;
export const BATCH = 600;
const MAX_ZOOM = 14;

export type Paint = "territory" | "accounts" | "type";
export type Counts = [clients: number, leads: number, prospects: number];
export type Stats = { drawn: number; ms: number };
export type MapDemo = ReturnType<typeof createMap>;

/** Every colour is one the islands already use, with a deeper one after dark */
const palette = {
  day: {
    territory: [
      "#ff4b1f",
      "#ffc72e",
      "#f7b6cf",
      "#0d4a35",
      "#1f35ff",
      "#c8102e",
    ],
    accounts: ["#ffffff", "#ffc4b3", "#ff8a68", "#ff4b1f"],
    type: ["#ff4b1f", "#0d4a35", "#1f35ff"],
    land: "#ffffff",
    gap: "#bfe3f2",
    ink: "#0e0e12",
    edge: "#ffffff",
  },
  night: {
    territory: [
      "#a8330f",
      "#9c7600",
      "#a35f7d",
      "#1c6b4e",
      "#2a3bd0",
      "#8a0f24",
    ],
    accounts: ["#17394b", "#5a2c22", "#a03a1c", "#ff5a2e"],
    type: ["#ff6a3d", "#ffc72e", "#8ea0ff"],
    land: "#17506e",
    gap: "#0b2f42",
    ink: "#fff0c2",
    edge: "#0b1f2b",
  },
};
export const colors = (paint: Paint, night: boolean) =>
  palette[night ? "night" : "day"][paint];

/** Made-up accounts, the same ones every visit, most important first. */
function createAccounts(paths: Path2D[]) {
  let seed = 41;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // Paint each state in its own number, then read the number under any point
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  paths.forEach((p, i) => {
    ctx.fillStyle = `rgb(${(i + 1) * 4} 0 0)`;
    ctx.fill(p);
  });
  const pixels = ctx.getImageData(0, 0, W, H).data;
  const stateAt = (x: number, y: number) => {
    if (x < 0 || y < 0 || x >= W || y >= H) return -1;
    const at = ((y | 0) * W + (x | 0)) * 4;
    // Soft edges mix two numbers, so a pixel counts only if a neighbour agrees
    const v = pixels[at];
    return v && v % 4 === 0 && (pixels[at + 4] === v || pixels[at - 4] === v)
      ? v / 4 - 1
      : -1;
  };

  const inside: number[][] = states.map(() => []);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const s = stateAt(x, y);
      if (s >= 0 && s < states.length) inside[s].push(x, y);
    }
  // Washington, D.C. can be too small to find, so use where its outline starts
  inside.forEach((list, s) => {
    if (!list.length)
      list.push(...states[s][1].match(/\d+/g)!.slice(0, 2).map(Number));
  });
  const spot = (s: number): [number, number] => {
    const k = ((random() * inside[s].length) / 2) | 0;
    return [inside[s][k * 2] + random(), inside[s][k * 2 + 1] + random()];
  };
  const centres = inside.map((list): [number, number] => {
    let x = 0;
    let y = 0;
    for (let i = 0; i < list.length; i += 2) {
      x += list[i];
      y += list[i + 1];
    }
    return [(x * 2) / list.length, (y * 2) / list.length];
  });
  const towns = states.map((_, s) => [spot(s), spot(s), spot(s), spot(s)]);

  // Bigger states get more accounts, and the east gets more than the west
  let sum = 0;
  const upTo = inside.map(
    (list, s) =>
      (sum +=
        Math.sqrt(list.length) *
        (0.4 + random()) *
        (0.5 + (centres[s][0] / W) * 1.6)),
  );
  const pick = () => {
    const at = random() * sum;
    return upTo.findIndex((v) => v >= at);
  };

  const x = new Float32Array(TOTAL);
  const y = new Float32Array(TOTAL);
  const type = new Uint8Array(TOTAL);
  const counts: Counts[] = states.map(() => [0, 0, 0]);
  for (let i = 0; i < TOTAL; i++) {
    const s = pick();
    let at = spot(s);
    if (random() < 0.7) {
      const town = towns[s][(random() * 4) | 0];
      const far = 16 * Math.sqrt(-2 * Math.log(random()));
      const turn = random() * Math.PI * 2;
      const near: [number, number] = [
        town[0] + Math.cos(turn) * far,
        town[1] + Math.sin(turn) * far,
      ];
      if (stateAt(...near) === s) at = near;
    }
    const r = random();
    x[i] = at[0];
    y[i] = at[1];
    type[i] = r < 0.36 ? 0 : r < 0.5 ? 1 : 2;
    counts[s][type[i]]++;
  }
  return { x, y, type, counts, centres, stateAt };
}

const middles = [
  [150, 130],
  [170, 340],
  [440, 180],
  [450, 430],
  [760, 210],
  [740, 420],
];

/** Draws the map and answers to the controls around it. */
export function createMap(
  canvas: HTMLCanvasElement,
  on: {
    stats: (s: Stats) => void;
    select: (state: number) => void;
  },
) {
  const ctx = canvas.getContext("2d")!;
  const paths = states.map(([, d]) => new Path2D(d));
  const data = createAccounts(paths);
  const totals = data.counts.map((c) => c[0] + c[1] + c[2]);
  const ranked = [...totals].sort((a, b) => a - b);
  const territory = data.centres.map(([x, y]) => {
    const d = middles.map((m) => Math.hypot(m[0] - x, m[1] - y));
    return d.indexOf(Math.min(...d));
  });
  const level = totals.map((n) =>
    Math.min(3, Math.floor((ranked.indexOf(n) / ranked.length) * 4)),
  );

  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const view = { x: W / 2, y: H / 2, zoom: 1 };
  const goal = { ...view };
  let paint: Paint = "territory";
  let everything = false;
  let chosen = -1;
  let frame = 0;
  let last = 0;
  let nudges: ReturnType<typeof setTimeout>[] = [];

  const density = () => Math.min(devicePixelRatio || 1, 2);
  const fit = () =>
    Math.min(canvas.clientWidth / W, canvas.clientHeight / H) * 0.97;

  /** A paper flag on a pole, drawn once per colour and then stamped */
  const flag = (color: string, edge: string) => {
    const r = density();
    const c = document.createElement("canvas");
    c.width = 16 * r;
    c.height = 20 * r;
    const f = c.getContext("2d")!;
    f.scale(r, r);
    const shape = new Path2D("M2 1H14L10.5 5.5L14 10H4.5V19H2Z");
    f.lineWidth = 2;
    f.strokeStyle = edge;
    f.stroke(shape);
    f.fillStyle = color;
    f.fill(shape);
    return c;
  };
  let flags: HTMLCanvasElement[] = [];
  const cutFlags = () => {
    const p = palette[isNight() ? "night" : "day"];
    flags = [0, 1, 2].map((t) =>
      flag(paint === "type" ? p.type[t] : p.ink, p.edge),
    );
  };

  function draw() {
    const started = performance.now();
    const r = density();
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (canvas.width !== Math.round(w * r)) canvas.width = Math.round(w * r);
    if (canvas.height !== Math.round(h * r)) canvas.height = Math.round(h * r);
    const p = palette[isNight() ? "night" : "day"];
    const scale = fit() * view.zoom;
    const left = w / 2 - view.x * scale;
    const top = h / 2 - view.y * scale;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(scale * r, 0, 0, scale * r, left * r, top * r);
    ctx.lineJoin = "round";
    ctx.lineWidth = 1.6 / scale;
    ctx.strokeStyle = p.gap;
    paths.forEach((path, i) => {
      ctx.fillStyle =
        paint === "territory"
          ? p.territory[territory[i]]
          : paint === "accounts"
            ? p.accounts[level[i]]
            : p.land;
      ctx.fill(path);
      ctx.stroke(path);
    });

    ctx.setTransform(r, 0, 0, r, 0, 0);
    const limit = everything ? TOTAL : BATCH;
    const size = w < 600 ? 0.6 : 1;
    let drawn = 0;
    for (let i = 0; i < TOTAL && drawn < limit; i++) {
      const x = left + data.x[i] * scale;
      const y = top + data.y[i] * scale;
      if (x < -16 || y < 0 || x > w + 4 || y > h + 20) continue;
      ctx.drawImage(
        flags[data.type[i]],
        x - 3 * size,
        y - 19 * size,
        16 * size,
        20 * size,
      );
      drawn++;
    }
    if (chosen >= 0) {
      ctx.setTransform(scale * r, 0, 0, scale * r, left * r, top * r);
      ctx.lineWidth = 9 / scale;
      ctx.strokeStyle = p.edge;
      ctx.stroke(paths[chosen]);
      ctx.lineWidth = 4.5 / scale;
      ctx.strokeStyle = p.ink;
      ctx.stroke(paths[chosen]);
    }
    on.stats({ drawn, ms: performance.now() - started });
  }

  const tick = (now: number) => {
    // Real time, so slow drawing takes fewer, bigger steps and still ends
    const dt = Math.min(now - last, 1000) / 1000;
    last = now;
    const k = still ? 1 : 1 - Math.exp(-dt * 11);
    let moving = false;
    for (const n of ["x", "y", "zoom"] as const) {
      view[n] += (goal[n] - view[n]) * k;
      if (Math.abs(goal[n] - view[n]) < (n === "zoom" ? 0.002 : 0.05))
        view[n] = goal[n];
      else moving = true;
    }
    draw();
    frame = moving ? requestAnimationFrame(tick) : 0;
  };
  const wake = () => {
    if (frame) return;
    last = performance.now() - 16;
    frame = requestAnimationFrame(tick);
  };
  const aim = (x: number, y: number, zoom: number) => {
    goal.zoom = Math.max(1, Math.min(MAX_ZOOM, zoom));
    // At full size the whole country is in view, so there is nowhere to go
    const free = 1 - 1 / goal.zoom;
    const keep = (v: number, size: number) =>
      size / 2 +
      Math.max(-1, Math.min(1, (v - size / 2) / ((size / 2) * free || 1))) *
        (size / 2) *
        free;
    goal.x = keep(x, W);
    goal.y = keep(y, H);
    wake();
  };
  const zoomBy = (by: number, x = goal.x, y = goal.y) => {
    const zoom = Math.max(1, Math.min(MAX_ZOOM, goal.zoom * by));
    const hold = goal.zoom / zoom;
    aim(x + (goal.x - x) * hold, y + (goal.y - y) * hold, zoom);
  };
  const stopNudges = () => {
    nudges.forEach(clearTimeout);
    nudges = [];
  };
  const choose = (s: number) => {
    chosen = s;
    on.select(s);
    wake();
  };

  /** Turns a spot on the screen into a spot on the map */
  const spotOf = (e: { clientX: number; clientY: number }) => {
    const b = canvas.getBoundingClientRect();
    const scale = fit() * view.zoom;
    return [
      view.x + (e.clientX - b.left - b.width / 2) / scale,
      view.y + (e.clientY - b.top - b.height / 2) / scale,
    ] as const;
  };

  const fingers = new Map<number, PointerEvent>();
  let travelled = 0;
  const apart = () => {
    const [a, b] = [...fingers.values()];
    return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
  };
  const middle = () => {
    const [a, b] = [...fingers.values()];
    return {
      clientX: (a.clientX + b.clientX) / 2,
      clientY: (a.clientY + b.clientY) / 2,
    };
  };
  const down = (e: PointerEvent) => {
    stopNudges();
    canvas.setPointerCapture(e.pointerId);
    fingers.set(e.pointerId, e);
    if (fingers.size === 1) travelled = 0;
  };
  const move = (e: PointerEvent) => {
    const was = fingers.get(e.pointerId);
    if (!was) return;
    if (fingers.size === 2) {
      const before = apart();
      const from = spotOf(middle());
      fingers.set(e.pointerId, e);
      travelled = 99;
      const to = spotOf(middle());
      aim(goal.x + from[0] - to[0], goal.y + from[1] - to[1], goal.zoom);
      return zoomBy(apart() / Math.max(1, before), ...to);
    }
    fingers.set(e.pointerId, e);
    const dx = e.clientX - was.clientX;
    const dy = e.clientY - was.clientY;
    travelled += Math.abs(dx) + Math.abs(dy);
    const scale = fit() * goal.zoom;
    aim(goal.x - dx / scale, goal.y - dy / scale, goal.zoom);
  };
  const up = (e: PointerEvent) => {
    if (!fingers.delete(e.pointerId) || e.type !== "pointerup") return;
    if (travelled < 6) choose(data.stateAt(...spotOf(e)));
  };
  const twice = (e: MouseEvent) => zoomBy(2, ...spotOf(e));
  // Only a trackpad pinch zooms, so scrolling past the map always works
  const wheel = (e: WheelEvent) => {
    if (!e.ctrlKey) return;
    e.preventDefault();
    zoomBy(Math.exp(-e.deltaY * 0.01), ...spotOf(e));
  };
  const key = (e: KeyboardEvent) => {
    const step = 90 / goal.zoom;
    const go: Record<string, () => void> = {
      ArrowLeft: () => aim(goal.x - step, goal.y, goal.zoom),
      ArrowRight: () => aim(goal.x + step, goal.y, goal.zoom),
      ArrowUp: () => aim(goal.x, goal.y - step, goal.zoom),
      ArrowDown: () => aim(goal.x, goal.y + step, goal.zoom),
      "+": () => zoomBy(1.7),
      "=": () => zoomBy(1.7),
      "-": () => zoomBy(1 / 1.7),
    };
    // At full size the arrows still scroll the page
    if (!go[e.key] || (e.key.startsWith("Arrow") && goal.zoom === 1)) return;
    e.preventDefault();
    go[e.key]();
  };

  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", up);
  canvas.addEventListener("dblclick", twice);
  canvas.addEventListener("wheel", wheel, { passive: false });
  canvas.addEventListener("keydown", key);
  const resized = new ResizeObserver(wake);
  resized.observe(canvas);
  const unwatch = onNightChange(() => {
    cutFlags();
    draw();
  });
  cutFlags();

  return {
    counts: data.counts,
    zoom: (by: number) => {
      stopNudges();
      zoomBy(by);
    },
    reset: () => {
      stopNudges();
      aim(W / 2, H / 2, 1);
    },
    choose,
    paint: (to: Paint) => {
      paint = to;
      cutFlags();
      wake();
    },
    /** Switches how markers are drawn, then moves the map so the change is felt */
    everything: (all: boolean) => {
      everything = all;
      stopNudges();
      wake();
      if (still) return;
      const { x, y, zoom } = goal;
      const far = Math.min(MAX_ZOOM, zoom * 1.7);
      nudges = [
        setTimeout(() => aim(x + 60 / zoom, y, far), 250),
        setTimeout(() => aim(x, y, zoom), 1300),
      ];
    },
    destroy: () => {
      cancelAnimationFrame(frame);
      stopNudges();
      resized.disconnect();
      unwatch();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
      canvas.removeEventListener("dblclick", twice);
      canvas.removeEventListener("wheel", wheel);
      canvas.removeEventListener("keydown", key);
    },
  };
}
