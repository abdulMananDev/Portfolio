"use client";
import { MotionConfig } from "framer-motion";

// Drops movement from all animations when the visitor prefers reduced motion.
export default function MotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
