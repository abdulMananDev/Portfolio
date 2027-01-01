import type { Metadata } from "next";
import { type Lang, languages, langs, pathIn } from "./i18n/languages";
import type { Words } from "./i18n/words";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.malikmanan.com"
).replace(/\/$/, "");

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/abdul-manan-malik-81163b1b2/",
  github: "https://github.com/abdulMananDev",
} as const;

/** Tells search engines which page is the same one in another language. */
export const alternatesFor = (path: string): Record<string, string> => ({
  ...Object.fromEntries(langs.map((l) => [l, pathIn(l, path)])),
  "x-default": path,
});

/** What every page says about itself to search engines and link previews. */
export function pageMetadata(
  lang: Lang,
  page: {
    path: string;
    title: string;
    description: string;
    type: "website" | "article";
    image: { url: string; alt: string };
  },
): Metadata {
  const { title, description } = page;
  const url = pathIn(lang, page.path);
  return {
    title,
    description,
    alternates: { canonical: url, languages: alternatesFor(page.path) },
    openGraph: {
      title,
      description,
      url,
      type: page.type,
      locale: languages[lang].og,
      images: [{ ...page.image, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

/** Page title, description and share card for a case study. */
export const workMetadata = (
  { lang, t }: Words,
  slug: string,
  title: string,
  description: string,
) =>
  pageMetadata(lang, {
    path: `/work/${slug}`,
    title: `${title} | Abdul Manan Malik`,
    description,
    type: "article",
    image: {
      url: `/og/${slug}.png`,
      alt: t("{title}, a case study by Abdul Manan Malik", { title }),
    },
  });
