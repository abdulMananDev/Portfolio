"use client";
import { useEffect, useRef, useState } from "react";
import { Globe } from "lucide-react";
import Languages from "./Languages";
import { useWords } from "./Speak";

/** The language button in the top bar. */
export default function LanguageMenu() {
  const { lang, t } = useWords();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const onAway = (e: Event) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onAway);
    window.addEventListener("focusin", onAway);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onAway);
      window.removeEventListener("focusin", onAway);
    };
  }, [open]);

  return (
    <div ref={root} className="relative" data-needs-script>
      <button
        ref={button}
        type="button"
        className="nav-item gap-2 cursor-pointer hover:text-sun"
        aria-expanded={open}
        aria-controls="languages"
        onClick={() => setOpen(!open)}
      >
        <Globe size={20} strokeWidth={2.6} aria-hidden />
        <span aria-hidden>{lang.toUpperCase()}</span>
        <span className="sr-only">{t("Language")}</span>
      </button>
      <div id="languages" hidden={!open}>
        <Languages
          className="absolute top-full end-0 min-w-44 bg-ink text-white py-2"
          onPick={() => setOpen(false)}
        />
      </div>
    </div>
  );
}
