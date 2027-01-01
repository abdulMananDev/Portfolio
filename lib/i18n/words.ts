import { createElement, Fragment, type ReactNode } from "react";
import { type Lang, pathIn } from "./languages";

/** English text to its translation. Empty for English itself. */
export type Messages = Record<string, string>;

/** Marks English text in a data file, so `npm run i18n` can find it. */
export const msg = (english: string) => english;

/** Western digits everywhere: the charts and the artwork use them too */
const locale = (lang: Lang) => (lang === "ar" ? "ar-u-nu-latn" : lang);

/** Everything a component needs to speak one language. */
export function createWords(lang: Lang, messages: Messages) {
  const say = (english: string) => messages[english] || english;
  const numbers = (options?: Intl.NumberFormatOptions) =>
    new Intl.NumberFormat(locale(lang), options);

  return {
    lang,
    /** A translation, with {name} filled in from `values` */
    t: (english: string, values: Record<string, string | number> = {}) =>
      say(english).replace(/\{(\w+)\}/g, (_, k) => String(values[k])),
    /** The same, for values that are elements */
    rich: (english: string, values: Record<string, ReactNode>): ReactNode =>
      say(english)
        .split(/\{(\w+)\}/)
        .map((part, i) =>
          i % 2 ? createElement(Fragment, { key: i }, values[part]) : part,
        ),
    /** A link to a page of this site, in this language */
    to: (path: string) => pathIn(lang, path),
    number: (n: number, options?: Intl.NumberFormatOptions) =>
      numbers(options).format(n),
    /** "a and b" */
    list: (items: string[]) => new Intl.ListFormat(locale(lang)).format(items),
    /** Mon to Sun */
    days: () =>
      Array.from({ length: 7 }, (_, i) =>
        new Intl.DateTimeFormat(locale(lang), {
          // Arabic has no short names, only long ones and single letters
          weekday: lang === "ar" ? "narrow" : "short",
          timeZone: "UTC",
        }).format(Date.UTC(2024, 0, 1 + i)),
      ),
    /** 14.5 becomes 2:30pm, or 14:30 where that is usual */
    clock: (h: number) => {
      const minutes = ((Math.round(h * 60) % 1440) + 1440) % 1440;
      if (lang !== "en")
        return new Intl.DateTimeFormat(locale(lang), {
          hour: "numeric",
          minute: "2-digit",
          timeZone: "UTC",
        }).format(minutes * 60000);
      const hour = Math.floor(minutes / 60);
      const rest = minutes % 60;
      return `${hour % 12 || 12}${rest ? `:${String(rest).padStart(2, "0")}` : ""}${hour < 12 ? "am" : "pm"}`;
    },
    /** A length of time, as its number and its unit: ["2.5", "hours"] */
    length: (h: number): [amount: string, unit: string] => {
      const short = h > 0 && h < 1;
      const n = short ? Math.round(h * 60) : h;
      const unitOf = (k: number) =>
        numbers({
          style: "unit",
          unit: short ? "minute" : "hour",
          unitDisplay: "long",
          maximumFractionDigits: 2,
        }).formatToParts(k);
      const parts = unitOf(n);
      // Arabic has one word for "two hours", with no number in it
      const named = parts.some((p) => p.type === "integer")
        ? parts
        : unitOf(100);
      return [
        numbers({ maximumFractionDigits: 2 }).format(n),
        named.find((p) => p.type === "unit")?.value ?? "",
      ];
    },
  };
}
export type Words = ReturnType<typeof createWords>;
