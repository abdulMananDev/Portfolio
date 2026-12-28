"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#skills", label: "Skills" },
  { href: "/#experience", label: "Experience" },
  { href: "/#about", label: "About" },
];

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
    <header className="fixed z-50 top-4 inset-x-[clamp(12px,3vw,48px)] flex justify-end md:justify-center pointer-events-none">
      <nav
        aria-label="Main"
        className="pointer-events-auto bg-ink text-white rounded-[28px] ring-1 ring-white/20 p-1.5 max-md:data-[open=true]:w-full"
        data-open={open}
      >
        <div className="flex items-center justify-between gap-1">
          <Link
            href="/"
            className="h-11 px-5 inline-flex items-center font-bold rounded-full"
          >
            Manan<span className="sr-only">, home</span>
          </Link>
          <div className="hidden md:flex items-center">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="h-11 px-4 inline-flex items-center rounded-full font-medium hover:bg-white/15 transition-colors"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              className="ml-1 h-11 px-5 inline-flex items-center rounded-full bg-white text-ink font-semibold hover:bg-cobalt hover:text-white transition-colors"
            >
              Hire me
            </Link>
          </div>
          <button
            ref={toggle}
            type="button"
            className="md:hidden grid place-items-center w-11 h-11 rounded-full"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {open && (
          <div
            id="mobile-menu"
            className="md:hidden px-5 pt-4 pb-5 flex flex-col"
          >
            {[...links, { href: "/#contact", label: "Hire me" }].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-2 text-4xl font-bold tracking-tight"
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
