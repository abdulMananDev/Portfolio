"use client";
import { useEffect, useRef } from "react";
import css from "./tea.module.css";

const dyes = [
  ["Sunset Yellow FCF", "#ff8a1c"],
  ["Brilliant Blue FCF", "#1877d8"],
  ["Carmoisine", "#b3123f"],
  ["Erythrosine", "#ff4f8b"],
  ["Fast Green FCF", "#00a08a"],
  ["Indigotine", "#3a3fa8"],
  ["Ponceau 4R", "#e0301e"],
];

/** Seven bands of dye drain away when seen, because none were detected. */
export default function DyeBands() {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    el.classList.add(css.full);
    const seen = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.classList.remove(css.full);
        seen.disconnect();
      },
      { threshold: 0.45 },
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  return (
    <ul ref={ref} className={css.bands}>
      {dyes.map(([name, color], i) => (
        <li
          key={name}
          style={
            {
              "--k": color,
              "--d": `${0.25 + i * 0.12}s`,
            } as React.CSSProperties
          }
        >
          <b>{name}</b>
          <span>Not detected</span>
        </li>
      ))}
      <li className={css.untested}>
        <b>Tartrazine</b>
        <span>Not tested</span>
      </li>
    </ul>
  );
}
