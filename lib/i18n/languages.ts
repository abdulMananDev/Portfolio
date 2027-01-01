/** Every language the site speaks. English lives at "/", the rest at "/<code>". */
export const languages = {
  en: { name: "English", og: "en_US", dir: "ltr" },
  de: { name: "Deutsch", og: "de_DE", dir: "ltr" },
  es: { name: "Español", og: "es_ES", dir: "ltr" },
  ru: { name: "Русский", og: "ru_RU", dir: "ltr" },
  hi: { name: "हिन्दी", og: "hi_IN", dir: "ltr" },
  ar: { name: "العربية", og: "ar_AR", dir: "rtl" },
} as const;

export type Lang = keyof typeof languages;
export const langs = Object.keys(languages) as Lang[];
export const translated = langs.filter((l) => l !== "en");

/** A path on this site, in the given language: ("de", "/#work") is "/de#work". */
export function pathIn(lang: Lang, path: string) {
  if (lang === "en") return path;
  return `/${lang}${path.replace(/^\/(?=#|$)/, "")}`;
}

/** Takes a path apart: "/de/work/sayline" is German, "/work/sayline". */
export function splitPath(pathname: string): { lang: Lang; path: string } {
  const [, first, ...rest] = pathname.split("/");
  const lang = translated.find((l) => l === first);
  return lang
    ? { lang, path: `/${rest.join("/")}` }
    : { lang: "en", path: pathname };
}
