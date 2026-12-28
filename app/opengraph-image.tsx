import { OG_SIZE, renderOgImage } from "@/lib/og";

export const alt = "Abdul Manan Malik, Senior Front-End Developer";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage(
    "Abdul Manan Malik",
    "Senior Front-End Developer · React · Next.js · TypeScript",
  );
}
