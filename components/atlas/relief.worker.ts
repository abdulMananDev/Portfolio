/**
 * Bakes the height of the paper landscape, and picks where each scrap of paper
 * lands on it. Runs off the main thread so the page stays responsive.
 */
import type { Layout } from "./islands";

export type Relief = {
  w: number;
  h: number;
  heights: Float32Array;
  /** x, y, island, unused */
  landings: Float32Array;
};

let seed = 91;
const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const perm = new Uint8Array(512);
for (let i = 0; i < 512; i++) perm[i] = (random() * 256) | 0;

function noise(x: number, y: number) {
  const X = Math.floor(x);
  const Y = Math.floor(y);
  const fx = x - X;
  const fy = y - Y;
  const u = fx * fx * fx * (fx * (fx * 6 - 15) + 10);
  const v = fy * fy * fy * (fy * (fy * 6 - 15) + 10);
  const g = (i: number, j: number) =>
    perm[(perm[(X + i) & 255] + Y + j) & 255] / 255;
  return (
    (g(0, 0) * (1 - u) + g(1, 0) * u) * (1 - v) +
    (g(0, 1) * (1 - u) + g(1, 1) * u) * v
  );
}
function fractal(x: number, y: number, octaves: number) {
  let sum = 0;
  let k = 0.5;
  for (; octaves--; k *= 0.5) {
    sum += k * noise(x, y);
    x = x * 2.03 + 17;
    y = y * 2.03 + 9;
  }
  return sum;
}

self.onmessage = (e: MessageEvent<{ layout: Layout; scraps: number }>) => {
  const { tall, bounds, islands } = e.data.layout;
  const w = tall ? 640 : 1200;
  const h = tall ? 1010 : 704;
  const heights = new Float32Array(w * h);
  const q = tall ? 1.7 : 1;
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++) {
      const x = (((i + 0.5) / w) * 2 - 1) * bounds[0];
      const y = (((j + 0.5) / h) * 2 - 1) * bounds[1];
      const f = 2.2 * q;
      const wx = x + ((fractal(x * f + 5, y * f, 3) - 0.44) * 0.42) / q;
      const wy = y + ((fractal(x * f, y * f + 31, 3) - 0.44) * 0.42) / q;
      let m = 0;
      for (const c of islands) {
        const d = Math.hypot(wx - c.x, (wy - c.y) * 1.12) / c.r;
        m = Math.max(m, Math.exp(-d * d * 1.55));
      }
      const rough = fractal(x * 3.1 * q + 40, y * 3.1 * q + 12, 5) - 0.47;
      heights[j * w + i] = m * 0.8 + rough * (0.2 + 0.32 * m) + 0.1;
    }

  const at = (x: number, y: number) => {
    const i = Math.round(((x / bounds[0] + 1) / 2) * w);
    const j = Math.round(((y / bounds[1] + 1) / 2) * h);
    return i < 0 || j < 0 || i >= w || j >= h ? 0 : heights[j * w + i];
  };
  const landings = new Float32Array(e.data.scraps * 4);
  for (let i = 0; i < e.data.scraps; i++) {
    const k = i % islands.length;
    const c = islands[k];
    let x = c.x;
    let y = c.y;
    for (let tries = 0; tries < 30; tries++) {
      const a = random() * Math.PI * 2;
      const r = Math.sqrt(random()) * c.r * 1.25;
      x = c.x + Math.cos(a) * r;
      y = c.y + Math.sin(a) * r;
      if (at(x, y) > 0.44) break;
    }
    landings.set([x, y, k, 0], i * 4);
  }
  const relief: Relief = { w, h, heights, landings };
  (self as unknown as Worker).postMessage(relief, [
    heights.buffer,
    landings.buffer,
  ]);
};
