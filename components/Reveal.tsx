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
    // Content already on screen stays put, and without script nothing is ever hidden
    if (!el || el.getBoundingClientRect().top < window.innerHeight) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.classList.add("waiting");
    // Measured on the parent, because a clipped element never counts as visible
    const seen = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
        el.classList.remove("waiting");
        seen.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    const mark = document.createElement("i");
    mark.setAttribute("aria-hidden", "true");
    mark.style.cssText = "display:block;height:1px;margin-bottom:-1px";
    el.before(mark);
    seen.observe(mark);
    return () => {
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
