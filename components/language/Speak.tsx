"use client";
import { createContext, type ReactNode, useContext, useMemo } from "react";
import type { Lang } from "@/lib/i18n/languages";
import { createWords, type Messages } from "@/lib/i18n/words";

const Context = createContext(createWords("en", {}));

/** Gives every client component inside it a language. */
export default function Speak({
  lang,
  messages,
  children,
}: {
  lang: Lang;
  messages: Messages;
  children: ReactNode;
}) {
  const words = useMemo(() => createWords(lang, messages), [lang, messages]);
  return <Context value={words}>{children}</Context>;
}

/** The words of the page's language. Server components use getWords instead. */
export const useWords = () => useContext(Context);
