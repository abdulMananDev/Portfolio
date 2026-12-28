"use client";
import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

const TEXT =
  "Most dashboards slow down when the data gets real. I take interfaces with hundreds of thousands of rows, live feeds and demanding users, and make them quick to load, clear to read and usable by everyone.";
const words = TEXT.split(" ");

function Word({
  children,
  i,
  progress,
}: {
  children: string;
  i: number;
  progress: MotionValue<number>;
}) {
  const start = i / words.length;
  const opacity = useTransform(progress, [start, start + 0.08], [0.18, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

export default function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.55"],
  });

  return (
    <section className="gutter py-28 md:py-52">
      <p
        ref={ref}
        className="max-w-[1240px] text-[clamp(28px,4.6vw,76px)] font-semibold leading-[1.08] tracking-[-0.03em]"
      >
        {words.map((w, i) => (
          <Word key={i} i={i} progress={scrollYProgress}>
            {w}
          </Word>
        ))}
      </p>
    </section>
  );
}
