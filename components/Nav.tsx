"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import NightSwitch from "./NightSwitch";
import { useWords } from "./language/Speak";
import LanguageMenu from "./language/LanguageMenu";
import Languages from "./language/Languages";
import { msg } from "@/lib/i18n/words";

const links = [
  { href: "/#work", label: msg("Work") },
  { href: "/#skills", label: msg("Skills") },
  { href: "/#experience", label: msg("Experience") },
  { href: "/#about", label: msg("About") },
];
const item = "nav-item";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const { t, to } = useWords();
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className="fixed z-50 top-0 end-0 max-md:data-[open=true]:start-0 text-base"
      data-open={open}
      style={{ viewTransitionName: "nav" }}
    >
      <nav aria-label={t("Main")} className="bg-ink text-white">
        <div className="flex items-center justify-between">
          <Link href={to("/")} className={`${item} px-5`}>
            Abdul Manan Malik<span className="sr-only">{t(", home")}</span>
          </Link>
          <div className="hidden md:flex">
            {links.map((l) => (
              <Link key={l.href} href={to(l.href)} className={item}>
                {t(l.label)}
              </Link>
            ))}
            <LanguageMenu />
            <NightSwitch />
            <Link
              href={to("/#contact")}
              className={`${item} px-6 bg-sun text-ink focus-visible:outline-ink`}
            >
              {t("Hire me")}
            </Link>
          </div>
          <div className="flex md:hidden">
            <NightSwitch onPress={() => setOpen(false)} />
            <button
              ref={toggle}
              type="button"
              className="nav-item bg-sun text-ink"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {t(open ? "Close" : "Menu")}
            </button>
          </div>
        </div>
        {open && (
          <div
            id="mobile-menu"
            className="md:hidden h-[calc(100svh-56px)] px-5 pt-6 flex flex-col gap-1"
          >
            {[...links, { href: "/#contact", label: msg("Hire me") }].map(
              (l) => (
                <Link
                  key={l.href}
                  href={to(l.href)}
                  onClick={() => setOpen(false)}
                  className="display text-[13vw] py-2 focus-visible:-outline-offset-4"
                >
                  {t(l.label)}
                </Link>
              ),
            )}
            <Languages className="mt-auto pt-4 pb-6 flex flex-wrap" />
          </div>
        )}
      </nav>
    </header>
  );
}
