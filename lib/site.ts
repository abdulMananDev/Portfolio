import type { Metadata } from "next";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.malikmanan.com"
).replace(/\/$/, "");

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/abdul-manan-malik-81163b1b2/",
  github: "https://github.com/abdulMananDev",
} as const;

/** Page title, description and share card for a case study. */
export function workMetadata(
  slug: string,
  title: string,
  description: string,
): Metadata {
  const full = `${title} | Abdul Manan Malik`;
  return {
    title: full,
    description,
    alternates: { canonical: `/work/${slug}` },
    openGraph: {
      title: full,
      description,
      url: `/work/${slug}`,
      type: "article",
      images: [
        {
          url: `/og/${slug}.png`,
          width: 1200,
          height: 630,
          alt: `${title}, a case study by Abdul Manan Malik`,
        },
      ],
    },
    twitter: { card: "summary_large_image", title: full, description },
  };
}
