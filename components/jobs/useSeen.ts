import { useEffect, type RefObject } from "react";

/** Calls start once the element is well on screen. Skipped when reduced motion is on. */
export function useSeen(
  ref: RefObject<HTMLElement | null>,
  prepare: () => void,
  start: () => void,
) {
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    prepare();
    const seen = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        seen.disconnect();
        start();
      },
      { threshold: 0.5 },
    );
    seen.observe(el);
    return () => seen.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- runs once per mount
  }, []);
}
