/** Server only. Importing this in a client component would ship every language. */
import type { Lang } from "./languages";
import ar from "./messages/ar.json";
import de from "./messages/de.json";
import es from "./messages/es.json";
import hi from "./messages/hi.json";
import ru from "./messages/ru.json";
import { createWords, type Messages } from "./words";

/**
 * Translations are kept in areas, so a page sends the browser only what its
 * interactive parts say. "server" is never sent. scripts/i18n.mjs knows which
 * file belongs to which area.
 */
export type Area =
  "shell" | "common" | "home" | "work" | "states" | "tea" | "server";
type Catalog = Record<Area, Messages>;
const catalogs: Record<Exclude<Lang, "en">, Catalog> = { ar, de, es, hi, ru };

/** The translations an interactive part of a page needs */
export function messagesFor(lang: Lang, areas: Area[]): Messages {
  if (lang === "en") return {};
  return Object.assign({}, ...areas.map((a) => catalogs[lang][a]));
}

/** For server components, which can use every area */
export const getWords = (lang: Lang) =>
  createWords(
    lang,
    lang === "en"
      ? {}
      : messagesFor(lang, Object.keys(catalogs[lang]) as Area[]),
  );
