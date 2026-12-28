"use client";
import { useSyncExternalStore } from "react";
import Link from "next/link";
import { projects } from "@/lib/projects";
import KineticText from "./KineticText";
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
      <main className="min-h-[100svh] bg-cobalt text-white gutter pt-32 pb-10 flex flex-col justify-between gap-16">
        <h1 className="display text-[clamp(56px,14vw,270px)]">
          <KineticText lines={["Dead link"]} />
        </h1>
        <div className="grid lg:grid-cols-2 gap-10 text-xl md:text-2xl leading-snug">
          <p className="max-w-[34ch] break-words">
            There&apos;s nothing at {pathname || "this address"}. It moved, or
            it never shipped.{" "}
            <Link href="/" className="link font-semibold">
              Go home
            </Link>
          </p>
          <ul className="space-y-3 font-semibold">
            {projects
              .filter((p) => p.caseStudy)
              .map((p) => (
                <li key={p.slug}>
                  <Link href={`/work/${p.slug}`} className="link">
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
