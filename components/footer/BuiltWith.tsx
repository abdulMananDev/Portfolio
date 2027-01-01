"use client";
import { useSyncExternalStore } from "react";
import { useWords } from "@/components/language/Speak";
import css from "./footer.module.css";

const watch = (fn: () => void) => {
  const seen = new PerformanceObserver(fn);
  seen.observe({ type: "paint", buffered: true });
  return () => seen.disconnect();
};
/** When this visitor first saw something, in milliseconds. Zero if unknown. */
const opened = () =>
  performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? 0;

export default function BuiltWith() {
  const { t, number } = useWords();
  const ms = useSyncExternalStore(watch, opened, () => 0);
  // A tab opened in the background, or a very slow line, says nothing useful
  const fair = ms > 0 && ms < 2500;
  return (
    <p className={`punch ${css.built}`}>
      <span className="block">
        {t("Built with Next.js, TypeScript and WebGL.")}{" "}
      </span>
      {fair && (
        <span className="strip">
          {t("Opened in {n} seconds.", {
            n: number(Math.max(0.1, ms / 1000), {
              minimumFractionDigits: 1,
              maximumFractionDigits: 1,
            }),
          })}
        </span>
      )}
    </p>
  );
}
