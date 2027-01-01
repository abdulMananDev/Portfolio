"use client";
import { type CSSProperties, useRef, useState } from "react";
import { useWords } from "@/components/language/Speak";
import css from "./footer.module.css";
import Kite from "./Kite";

/** The kite is cut loose from the footer, so it stays in view while the page moves */
export default function ToTop() {
  const { t } = useWords();
  const kite = useRef<HTMLSpanElement>(null);
  const [from, setFrom] = useState<CSSProperties>();

  const letGo = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const { left, top } = kite.current!.getBoundingClientRect();
    setFrom({ position: "fixed", left, top, right: "auto", bottom: "auto" });
  };

  return (
    <a href="#top" className={css.up} onClick={letGo}>
      <span className="strip">{t("Back to top")}</span>
      <span
        ref={kite}
        className={css.flight}
        style={from}
        data-flying={from && ""}
        onAnimationEnd={() => setFrom(undefined)}
      >
        <Kite className={css.small} />
      </span>
    </a>
  );
}
