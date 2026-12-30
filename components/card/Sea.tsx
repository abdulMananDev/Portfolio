import type { CSSProperties } from "react";
import css from "./card.module.css";

/** Where each island lies: centre and size, in shares of the section */
const isles = [
  { x: 4, y: 30, size: 46, seed: 3, drift: 90 },
  { x: 84, y: 14, size: 38, seed: 11, drift: 150 },
  { x: 96, y: 62, size: 34, seed: 23, drift: 60 },
  { x: 62, y: 96, size: 48, seed: 31, drift: 120 },
  { x: 14, y: 92, size: 28, seed: 47, drift: 170 },
  { x: 48, y: 36, size: 22, seed: 59, drift: 40 },
];
const LEVELS = 4;

/** One height line: a rough many-sided shape, cut straight like paper */
function outline(seed: number, level: number) {
  const sides = 17;
  const r = 480 * (1 - level * 0.225);
  return Array.from({ length: sides }, (_, i) => {
    const a = (i / sides) * Math.PI * 2;
    const rough =
      0.78 +
      0.13 * Math.sin(a * 2 + seed) +
      0.08 * Math.sin(a * 5 + seed * 2.3 + level * 0.5) +
      0.04 * Math.sin(i * 12.9 + seed + level * 3);
    const x = 500 + Math.cos(a) * r * rough + level * 14;
    const y = 500 + Math.sin(a) * r * rough * 0.86 - level * 18;
    return `${Math.round(x)} ${Math.round(y)}`;
  }).join("L");
}

/** The islands from the opening map, seen from straight above. */
export default function Sea() {
  return (
    <div className={css.sea} aria-hidden>
      {isles.map((isle) => (
        <svg
          key={isle.seed}
          viewBox="0 0 1000 1000"
          style={
            {
              "--px": `${isle.x}%`,
              "--py": `${isle.y}%`,
              "--size": isle.size,
              "--drift": `${isle.drift}px`,
            } as CSSProperties
          }
        >
          {Array.from({ length: LEVELS }, (_, level) => (
            <path
              key={level}
              d={`M${outline(isle.seed, level)}Z`}
              style={{ fill: `var(--sea-${level})` }}
            />
          ))}
        </svg>
      ))}
    </div>
  );
}
