"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import NightSwitch from "./NightSwitch";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#skills", label: "Skills" },
  { href: "/#experience", label: "Experience" },
  { href: "/#about", label: "About" },
];
const item =
  "h-14 px-4 inline-flex items-center font-bold hover:bg-white hover:text-ink focus-visible:-outline-offset-4";

export default function Nav() {
  const [open, setOpen] = useState(false);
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
      className="fixed z-50 top-0 right-0 max-md:data-[open=true]:left-0 text-base"
      data-open={open}
      style={{ viewTransitionName: "nav" }}
    >
      <nav aria-label="Main" className="bg-ink text-white">
        <div className="flex items-center justify-between">
          <Link href="/" className={`${item} px-5`}>
            Abdul Manan Malik<span className="sr-only">, home</span>
          </Link>
          <div className="hidden md:flex">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className={item}>
                {l.label}
              </Link>
            ))}
            <NightSwitch />
            <Link
              href="/#contact"
              className={`${item} px-6 bg-sun text-ink focus-visible:outline-ink`}
            >
              Hire me
            </Link>
          </div>
          <div className="flex md:hidden">
            <NightSwitch onPress={() => setOpen(false)} />
            <button
              ref={toggle}
              type="button"
              className="h-14 px-5 font-bold bg-sun text-ink focus-visible:-outline-offset-4"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
        {open && (
          <div
            id="mobile-menu"
            className="md:hidden h-[calc(100svh-56px)] px-5 pt-6 flex flex-col gap-1"
          >
            {[...links, { href: "/#contact", label: "Hire me" }].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="display text-[13vw] py-2 focus-visible:-outline-offset-4"
              >
                {l.label}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
