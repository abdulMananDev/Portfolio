"use client";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useWords } from "@/components/language/Speak";
import css from "./map.module.css";

const Demo = lazy(() => import("./Demo"));

/** Holds the map's place, and fetches it when the visitor gets close. */
export default function TryMap() {
  const { t } = useWords();
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const seen = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        seen.disconnect();
        setNear(true);
      },
      { rootMargin: "700px" },
    );
    seen.observe(ref.current!);
    return () => seen.disconnect();
  }, []);

  return (
    <div data-needs-script>
      <div className="gutter grid md:grid-cols-[minmax(0,1fr)_33vw] gap-x-[4vw] gap-y-6 items-end">
        <h2 className={`display ${css.title}`}>{t("Try the map")}</h2>
        <p className="max-w-[40ch]">
          {t(
            "Draw every marker at once and the map gets heavy. Draw 600 at a time and it moves again. The accounts are made up, because the real product is private.",
          )}
        </p>
      </div>
      <div ref={ref} className={css.place}>
        {near && (
          <Suspense>
            <Demo />
          </Suspense>
        )}
      </div>
    </div>
  );
}
