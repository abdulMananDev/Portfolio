"use client";
import { useEffect, useRef } from "react";

/** Slides its content out from a straight cut when it scrolls into view. */
export default function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Measured on the parent, because a clipped element never counts as visible
    const seen = new IntersectionObserver(
      ([e]) => {
        const { top, width } = e.boundingClientRect;
        if (!e.isIntersecting && (top > 0 || !width)) return;
        el.classList.remove("waiting");
        seen.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    const mark = document.createElement("i");
    mark.setAttribute("aria-hidden", "true");
    mark.style.cssText = "display:block;height:1px;margin-bottom:-1px";
    // The browser measures every block in one go here. Asking each one is slow.
    // Content already on screen stays put, and without script nothing is hidden.
    const first = new IntersectionObserver(([e]) => {
      first.disconnect();
      // No width means the section is not laid out yet, so it is further down
      const { top, width } = e.boundingClientRect;
      if (width && top < window.innerHeight) return;
      el.classList.add("waiting");
      el.before(mark);
      seen.observe(mark);
    });
    first.observe(el);
    return () => {
      first.disconnect();
      seen.disconnect();
      mark.remove();
      el.classList.remove("waiting");
    };
  }, []);

  return (
    <div ref={ref} className={`cut ${className}`}>
      {children}
    </div>
  );
}
