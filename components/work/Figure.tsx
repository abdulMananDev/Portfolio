"use client";
import { useRef, type ReactNode } from "react";
import { useSeen } from "@/components/jobs/useSeen";

/** Holds a drawing and lets it draw itself once it is seen. */
export default function Figure({
  alt,
  box,
  children,
}: {
  alt: string;
  box: string;
  children: ReactNode;
}) {
  const ref = useRef<SVGSVGElement>(null);
  useSeen(
    ref as unknown as React.RefObject<HTMLElement | null>,
    () => ref.current?.classList.add("undrawn"),
    () => ref.current?.classList.remove("undrawn"),
  );
  return (
    <svg
      ref={ref}
      role="img"
      aria-label={alt}
      viewBox={box}
      className="art w-full h-auto"
    >
      {children}
    </svg>
  );
}
