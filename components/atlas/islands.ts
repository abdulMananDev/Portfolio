import { projects } from "@/lib/projects";

/** Island centre and radius, in units of half the screen height. */
export type Island = { x: number; y: number; r: number };
export type Layout = {
  tall: boolean;
  /** Half-size of the mapped area */
  bounds: [number, number];
  islands: Island[];
};

const wide: Record<string, Island> = {
  sayline: { x: -1.14, y: 0.36, r: 0.36 },
  "territory-intelligence": { x: -0.3, y: 0.38, r: 0.43 },
  leadvector: { x: 0.56, y: 0.42, r: 0.34 },
  upliftarray: { x: 1.27, y: 0.36, r: 0.31 },
  "new-fast-tea": { x: 0.2, y: -0.42, r: 0.42 },
  "indonesia-dashboard": { x: 1.02, y: -0.45, r: 0.44 },
};
const tall: Record<string, Island> = {
  sayline: { x: -0.23, y: 0.62, r: 0.2 },
  "territory-intelligence": { x: 0.18, y: 0.55, r: 0.23 },
  "new-fast-tea": { x: -0.17, y: 0.18, r: 0.23 },
  leadvector: { x: 0.27, y: 0.16, r: 0.17 },
  "indonesia-dashboard": { x: -0.12, y: -0.25, r: 0.24 },
  upliftarray: { x: 0.28, y: -0.2, r: 0.16 },
};

export function layoutFor(width: number, height: number): Layout {
  const isTall = height > width;
  const from = isTall ? tall : wide;
  return {
    tall: isTall,
    bounds: isTall ? [0.95, 1.5] : [2.3, 1.35],
    islands: projects.map((p) => from[p.slug]),
  };
}
