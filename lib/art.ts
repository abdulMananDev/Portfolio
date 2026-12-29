/**
 * One drawing per project, each built from a fact about it. `draw` returns the
 * SVG markup the server sends; `play` moves the same shapes in the browser.
 */
export type Pointer = { x: number; y: number; near: number };

export type Art = {
  alt: string;
  viewBox: string;
  /** SVG preserveAspectRatio on wide screens; "slice" art fills its space to the edge */
  fit: string;
  draw: () => string;
  /** near runs from 0 (no pointer) to 1. t is in seconds. */
  play: (svg: SVGSVGElement, p: Pointer, t: number) => void;
};

// Set in globals.css, so drawings change with day and night
const INK = "currentColor";
const COBALT = "var(--art-blue)";
const RED = "var(--art-red)";
const n1 = (v: number) => v.toFixed(1);
const times = (n: number, f: (i: number) => string) =>
  Array.from({ length: n }, (_, i) => f(i)).join("");
const all = (svg: SVGSVGElement, sel: string) =>
  svg.querySelectorAll<SVGElement>(sel);

const stroke = (d: string, color: string, delay: number, width = 13) =>
  `<path class="ink" pathLength="1" style="--d:${delay.toFixed(2)}s" d="${d}" stroke="${color}" stroke-width="${width}" fill="none"/>`;

/* Sayline: tangled questions straighten out by the time they reach the bubble */
const voices = ["#ff5a3c", "#ffc72e", "#f7b6cf", "#8ccbe6"];
const replies = [580, 540, 588, 500, 570, 592, 470];
function voice(i: number, t: number, tangle: number) {
  let d = "";
  for (let x = -40; x <= 300; x += 10) {
    const k = Math.max(0, Math.min(1, (318 - x) / 250));
    const wave =
      Math.sin(x * 0.026 + i * 2.1 + t) * 70 +
      Math.sin(x * 0.043 - i * 1.3 - t * 0.7) * 38;
    d += `${d ? "L" : "M"}${x} ${n1(118 + i * 42 + k * k * (3 - 2 * k) * wave * tangle)}`;
  }
  return d;
}

/* Territory: 60 cells from evenly spread seeds, each clipped against the others */
type Point = [number, number];
const MAP_W = 760;
const MAP_H = 560;
const cells = (() => {
  let s = 7;
  const random = () => (s = (s * 16807) % 2147483647) / 2147483647;
  let seeds: Point[] = Array.from({ length: 60 }, () => [
    random() * MAP_W,
    random() * MAP_H,
  ]);
  const clip = (poly: Point[], a: Point, b: Point) => {
    const side = (v: Point) =>
      (v[0] - (a[0] + b[0]) / 2) * (b[0] - a[0]) +
      (v[1] - (a[1] + b[1]) / 2) * (b[1] - a[1]);
    const out: Point[] = [];
    poly.forEach((v, i) => {
      const w = poly[(i + 1) % poly.length];
      const dv = side(v);
      const dw = side(w);
      if (dv <= 0) out.push(v);
      if (dv * dw < 0) {
        const t = dv / (dv - dw);
        out.push([v[0] + (w[0] - v[0]) * t, v[1] + (w[1] - v[1]) * t]);
      }
    });
    return out;
  };
  const box: Point[] = [
    [0, 0],
    [MAP_W, 0],
    [MAP_W, MAP_H],
    [0, MAP_H],
  ];
  let polys: Point[][] = [];
  for (let round = 0; round < 4; round++) {
    polys = seeds.map((a, i) =>
      seeds.reduce((q, b, j) => (i === j ? q : clip(q, a, b)), box),
    );
    seeds = polys.map((q) => {
      let area = 0;
      let x = 0;
      let y = 0;
      q.forEach((v, i) => {
        const w = q[(i + 1) % q.length];
        const c = v[0] * w[1] - w[0] * v[1];
        area += c;
        x += (v[0] + w[0]) * c;
        y += (v[1] + w[1]) * c;
      });
      return [x / 3 / area, y / 3 / area];
    });
  }
  return polys.map((poly, i) => ({ poly, at: seeds[i] }));
})();
/** The ten cells nearest a point, and where their middle is. */
function lit(x: number, y: number) {
  const near = cells
    .map((c, i) => ({ i, d: Math.hypot(c.at[0] - x, c.at[1] - y) }))
    .sort((a, b) => a.d - b.d)
    .slice(0, 10)
    .map((c) => c.i);
  const mid = (k: 0 | 1) =>
    near.reduce((sum, i) => sum + cells[i].at[k], 0) / near.length;
  return { near, x: mid(0), y: mid(1) };
}
const START = lit(400, 285);

/* Tea: seven plumes, one per dye tested */
const plumes = [140, 200, 165, 250, 180, 215, 130];
function plume(i: number, t: number, lean: number) {
  let d = `M${194 + i * 42} 272`;
  for (let y = 1; y <= plumes[i] / 10; y++) {
    const sway =
      Math.sin(y * 0.42 + i * 0.9 - t * 1.6) * 13 * Math.min(1, y / 5);
    d += `L${n1(194 + i * 42 + sway + lean * y * y * 0.11)} ${272 - y * 10}`;
  }
  return d;
}

/* LeadVector: a field of arrows that all face one lead */
const COLS = 11;
const ROWS = 9;
const lead = { x: 470, y: 230 };
function arrow(i: number, x: number, y: number) {
  const ax = 34 + (i % COLS) * 66;
  const ay = 30 + Math.floor(i / COLS) * 64;
  const dx = x - ax;
  const dy = y - ay;
  const d = Math.hypot(dx, dy);
  const size = d < 68 ? 0 : 0.62 + 0.5 * Math.exp((-d * d) / 42000);
  return `translate(${ax} ${ay}) rotate(${n1((Math.atan2(dy, dx) * 180) / Math.PI)}) scale(${size.toFixed(2)})`;
}

/* Indonesia: one line per province */
const RAYS = 34;
function ray(i: number, grow: number) {
  const a = (i / RAYS) * Math.PI * 2 - Math.PI / 2;
  const len = 66 + 56 * (1 + Math.sin(i * 1.9) * Math.cos(i * 0.7)) + grow;
  const at = (r: number) =>
    `${n1(320 + Math.cos(a) * r)} ${n1(280 + Math.sin(a) * r)}`;
  return `M${at(82)}L${at(82 + len)}`;
}

/* UpliftArray: two people and the signal between them */
const arches = (x: number, color: string) =>
  times(6, (i) => {
    const r = 150 - i * 24;
    return stroke(
      `M${x - r} 520V500A${r} ${r} 0 0 1 ${x + r} 500V520`,
      color,
      0.1 + (5 - i) * 0.06,
    );
  });

export const art: Record<string, Art> = {
  sayline: {
    alt: "Tangled lines settling into neat lines inside a speech bubble",
    viewBox: "0 40 640 480",
    fit: "xMaxYMax meet",
    draw: () =>
      `<path d="M314 60H660V430H440L378 496V430H314Z" fill="${COBALT}"/>` +
      times(
        7,
        (i) =>
          `<path class="voice" d="${voice(i, 0, 1)}" stroke="${voices[i % 4]}" stroke-width="13" fill="none"/>` +
          stroke(`M356 ${118 + i * 42}H${replies[i]}`, "#fff", 0.2 + i * 0.07),
      ),
    play: (svg, p, t) => {
      // The closer the pointer gets to the bubble, the calmer the questions
      const calm = Math.max(0, Math.min(1, p.x / 340)) * p.near;
      all(svg, ".voice").forEach((el, i) =>
        el.setAttribute("d", voice(i, t * 0.7, 1 - calm * 0.92)),
      );
    },
  },
  "territory-intelligence": {
    alt: "Map of sixty territories with ten lit in orange",
    // Cropped a little, so the gaps around the outer cells stay out of sight
    viewBox: `6 6 ${MAP_W - 12} ${MAP_H - 12}`,
    fit: "xMidYMid slice",
    draw: () =>
      cells
        .map(
          ({ poly }, i) =>
            `<path class="cell${START.near.includes(i) ? " lit" : ""}" d="M${poly.map((v) => v.map(n1).join(" ")).join("L")}Z"/>`,
        )
        .join("") +
      `<text x="${n1(START.x)}" y="${n1(START.y + 44)}" text-anchor="middle" font-size="124" fill="#0e0e12">10</text>`,
    play: (svg, p) => {
      const now = p.near > 0.5 ? lit(p.x, p.y) : START;
      const key = [...now.near].sort((a, b) => a - b).join();
      if (svg.dataset.lit === key) return;
      svg.dataset.lit = key;
      all(svg, ".cell").forEach((el, i) =>
        el.classList.toggle("lit", now.near.includes(i)),
      );
      const text = svg.querySelector("text")!;
      text.setAttribute("x", n1(now.x));
      text.setAttribute("y", n1(now.y + 44));
    },
  },
  "new-fast-tea": {
    alt: "Glass of milky tea with seven plumes of steam",
    viewBox: "130 14 380 500",
    fit: "xMidYMax meet",
    draw: () =>
      times(7, (i) =>
        stroke(plume(i, 0, 0), i % 2 ? "#ffd98a" : "#f2a81d", i * 0.07),
      ) +
      `<path d="M170 300H470L434 542H206Z" fill="#f4e6c8"/><path d="M182 330H458L430 516H210Z" fill="#c4692b"/><path d="M182 330H458L455 350Q386 366 320 350T185 350Z" fill="#e9a35e"/>` +
      times(5, (i) => {
        const x = i * 46 - 92;
        return `<path d="M${320 + x} 384L${n1(320 + x * 0.82)} 492" stroke="#e08a45" stroke-width="13"/>`;
      }),
    play: (svg, p, t) => {
      const lean = ((p.x - 320) / 190) * p.near;
      all(svg, ".ink").forEach((el, i) =>
        el.setAttribute("d", plume(i, t, lean)),
      );
    },
  },
  leadvector: {
    alt: "Field of arrows all pointing at one blue dot",
    viewBox: "0 0 730 570",
    fit: "xMinYMin slice",
    draw: () =>
      times(
        COLS * ROWS,
        (i) =>
          `<path class="arrow" d="M-23 0H20M7 -14L21 0L7 14" transform="${arrow(i, lead.x, lead.y)}" stroke="${INK}" stroke-width="11" fill="none"/>`,
      ) + `<circle cx="${lead.x}" cy="${lead.y}" r="46" fill="${COBALT}"/>`,
    play: (svg, p, t) => {
      const mix = (idle: number, held: number) => idle + (held - idle) * p.near;
      const x = mix(430 + Math.cos(t * 0.4) * 190, p.x);
      const y = mix(280 + Math.sin(t * 0.55) * 140, p.y);
      all(svg, ".arrow").forEach((el, i) =>
        el.setAttribute("transform", arrow(i, x, y)),
      );
      const dot = svg.querySelector("circle")!;
      dot.setAttribute("cx", n1(x));
      dot.setAttribute("cy", n1(y));
    },
  },
  "indonesia-dashboard": {
    alt: "Thirty-four lines radiating from the number 34",
    viewBox: "60 26 520 508",
    fit: "xMaxYMax meet",
    draw: () =>
      times(RAYS, (i) =>
        stroke(ray(i, 0), i % 2 ? "#ffb3bd" : "#fff", i * 0.018, 14),
      ) +
      `<text x="320" y="307" text-anchor="middle" fill="#fff" font-size="76">34</text>`,
    play: (svg, p, t) => {
      const facing = Math.atan2(p.y - 280, p.x - 320);
      all(svg, ".ink").forEach((el, i) => {
        const a = (i / RAYS) * Math.PI * 2 - Math.PI / 2;
        const beam = Math.exp((Math.cos(a - facing) - 1) * 9) * 70 * p.near;
        el.setAttribute("d", ray(i, Math.sin(t * 1.4 + i * 0.9) * 7 + beam));
      });
    },
  },
  upliftarray: {
    alt: "Two figures joined by three arcs",
    viewBox: "30 40 580 470",
    fit: "xMidYMax meet",
    draw: () =>
      arches(196, RED) +
      `<path d="M280 520V500A164 164 0 0 1 608 500V520Z" fill="var(--bg)"/>` +
      arches(444, COBALT) +
      `<circle cx="196" cy="262" r="62" fill="${RED}"/><circle cx="444" cy="262" r="62" fill="${COBALT}"/>` +
      times(3, (i) =>
        stroke(
          `M${274 - i * 16} ${196 - i * 44}Q320 ${150 - i * 52} ${366 + i * 16} ${196 - i * 44}`,
          INK,
          0.5 + i * 0.1,
        ),
      ),
    play: (svg, p, t) => {
      all(svg, ".ink").forEach((el, i) => {
        if (i >= 12) {
          // The signal travels upward
          const pulse = Math.max(0, Math.sin(t * 3 - (i - 12) * 1.1));
          el.setAttribute("stroke-width", n1(11 + pulse * 8));
          return;
        }
        const x = i < 6 ? 196 : 444;
        const r = 150 - (i % 6) * 24;
        const off = Math.abs(Math.hypot(p.x - x, p.y - 500) - r);
        el.setAttribute(
          "stroke-width",
          n1(13 + 9 * p.near * Math.exp((-off * off) / 900)),
        );
      });
    },
  },
};
