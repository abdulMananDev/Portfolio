"use client";
import { useEffect, useRef } from "react";

/**
 * Headline whose letters widen near the cursor and narrow away from it, using
 * the font's width axis. Real text is exposed once to assistive technology.
 */
export default function KineticText({ lines }: { lines: string[] }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (
      !window.matchMedia(
        "(hover: hover) and (prefers-reduced-motion: no-preference)",
      ).matches
    )
      return;

    const rows = [...root.children].map((row) =>
      [...row.children].map((el) => ({
        el: el as HTMLElement,
        now: 0,
        goal: 0,
      })),
    );
    let frame = 0;

    const animate = () => {
      let moving = false;
      for (const row of rows)
        for (const l of row) {
          l.now += (l.goal - l.now) * 0.14;
          if (Math.abs(l.goal - l.now) > 0.004) moving = true;
          l.el.style.fontStretch = `${125 - l.now * 45}%`;
          l.el.style.fontWeight = `${Math.round(800 - l.now * 250)}`;
        }
      frame = moving ? requestAnimationFrame(animate) : 0;
    };
    const run = () => {
      if (!frame) frame = requestAnimationFrame(animate);
    };

    const onMove = (e: PointerEvent) => {
      const box = root.getBoundingClientRect();
      const reach = box.width * 0.16;
      const near = e.clientY > box.top - 80 && e.clientY < box.bottom + 80;
      const boxes = near
        ? rows.map((row) => row.map((l) => l.el.getBoundingClientRect()))
        : [];
      rows.forEach((row, r) =>
        row.forEach((l, i) => {
          if (!near) return void (l.goal = 0);
          const b = boxes[r][i];
          const d = Math.hypot(
            e.clientX - (b.left + b.width / 2),
            (e.clientY - (b.top + b.height / 2)) * 0.8,
          );
          l.goal = Math.min(1, Math.max(0, (d - reach * 0.5) / (reach * 3.4)));
        }),
      );
      run();
    };
    const onLeave = () => {
      for (const row of rows) for (const l of row) l.goal = 0;
      run();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <>
      <span className="sr-only">{lines.join(" ")}</span>
      <span ref={ref} aria-hidden="true" className="block">
        {lines.map((line, r) => (
          <span key={line} className="kinetic-line">
            {[...line].map((ch, i) => (
              <span key={i} style={{ "--i": i + r * 5 } as React.CSSProperties}>
                {ch}
              </span>
            ))}
          </span>
        ))}
      </span>
    </>
  );
}
