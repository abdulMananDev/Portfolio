"use client";
import { useSyncExternalStore } from "react";
import Link from "next/link";
import { projects } from "@/lib/projects";
import Nav from "./Nav";

const noSubscribe = () => () => {};

export default function NotFound() {
  // This page is prerendered once, so the requested path is only known in the browser.
  const pathname = useSyncExternalStore(
    noSubscribe,
    () => window.location.pathname,
    () => "",
  );

  return (
    <>
      <Nav />
      <main className="min-h-[100svh] bg-sun text-ink gutter pt-24 pb-10 flex flex-col justify-between gap-14 overflow-clip">
        <h1 className="display text-[clamp(72px,21vw,430px)]">
          Dead <span className="block">link</span>
        </h1>
        <div className="grid lg:grid-cols-[33vw_minmax(0,1fr)] gap-10 lg:gap-0">
          <div>
            <p className="max-w-[30ch] break-words">
              There&apos;s nothing at {pathname || "this address"}. It moved, or
              it never shipped.
            </p>
            <Link href="/" className="btn mt-6">
              Go home
            </Link>
          </div>
          <ul className="flex flex-wrap gap-x-8 gap-y-1 font-extrabold text-[clamp(20px,2.4vw,42px)] leading-tight tracking-[-0.02em]">
            {projects.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/work/${p.slug}`}
                  className="link inline-block py-1"
                >
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </>
  );
}
