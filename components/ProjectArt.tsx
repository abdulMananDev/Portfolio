"use client";
import { useEffect, useRef } from "react";
import { useWords } from "./language/Speak";
import { art, type Pointer } from "@/lib/art";

/** A project's drawing. It draws itself in, then follows the pointer. */
export default function ProjectArt({
  slug,
  className = "",
}: {
  slug: string;
  className?: string;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const { alt, viewBox, fit, draw } = art[slug];
  const { t } = useWords();

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches)
      return;
    const { play } = art[slug];
    const p: Pointer = { x: 320, y: 270, near: 0 };
    const goal = { x: 320, y: 270, near: 0 };
    let frame = 0;
    let time = 0;
    let last = 0;
    let first = true;

    const tick = (now: number) => {
      const dt = Math.min(now - last, 60) / 1000;
      last = now;
      time += dt;
      const k = 1 - Math.exp(-dt * 12);
      p.x += (goal.x - p.x) * k;
      p.y += (goal.y - p.y) * k;
      p.near += (goal.near - p.near) * k;
      play(svg, p, time);
      frame = requestAnimationFrame(tick);
    };
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      // No width means the section is not laid out yet, so it is further down
      const { top, width } = e.boundingClientRect;
      if (first && (!width || top > window.innerHeight))
        svg.classList.add("undrawn");
      first = false;
      if (!e.isIntersecting) return;
      svg.classList.remove("undrawn");
      last = performance.now();
      frame = requestAnimationFrame(tick);
    });
    seen.observe(svg);

    // Listen on the whole poster, so the art also reacts while reading the text
    const area = svg.closest<HTMLElement>("[data-art-area]");
    if (!area) return () => seen.disconnect();
    const move = (e: PointerEvent) => {
      const m = svg.getScreenCTM();
      if (!m) return;
      const at = new DOMPoint(e.clientX, e.clientY).matrixTransform(
        m.inverse(),
      );
      goal.x = at.x;
      goal.y = at.y;
      goal.near = 1;
    };
    const leave = () => (goal.near = 0);
    area.addEventListener("pointermove", move, { passive: true });
    area.addEventListener("pointerdown", move, { passive: true });
    area.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerdown", move);
      area.removeEventListener("pointerleave", leave);
    };
  }, [slug]);

  return (
    <svg
      ref={ref}
      role="img"
      aria-label={t(alt)}
      viewBox={viewBox}
      preserveAspectRatio={fit}
      className={`art ${className}`}
      dangerouslySetInnerHTML={{ __html: draw(t) }}
    />
  );
}
