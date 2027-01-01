import type { MetadataRoute } from "next";
import { langs, pathIn } from "@/lib/i18n/languages";
import { projects } from "@/lib/projects";
import { alternatesFor, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const inEvery = (
    path: string,
    rest: Pick<MetadataRoute.Sitemap[number], "changeFrequency" | "priority">,
  ) =>
    langs.map((lang) => ({
      url: `${SITE_URL}${pathIn(lang, path).replace(/^\/$/, "")}`,
      lastModified,
      ...rest,
      alternates: {
        languages: Object.fromEntries(
          Object.entries(alternatesFor(path)).map(([l, p]) => [
            l,
            `${SITE_URL}${p.replace(/^\/$/, "")}`,
          ]),
        ),
      },
    }));

  return [
    ...inEvery("/", { changeFrequency: "monthly", priority: 1 }),
    ...projects.flatMap((p) =>
      inEvery(`/work/${p.slug}`, { changeFrequency: "yearly", priority: 0.8 }),
    ),
  ];
}
