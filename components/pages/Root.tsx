import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "@/app/globals.css";
import { EARLY_SCRIPT } from "@/lib/early";
import { NIGHT_SCRIPT } from "@/lib/night";
import { type Lang, languages } from "@/lib/i18n/languages";
import { getWords } from "@/lib/i18n/server";
import { pageMetadata, SITE_URL } from "@/lib/site";

// Archivo, cut down to the letters, weights and widths this site uses
const archivo = localFont({
  src: "../../app/fonts/archivo.woff2",
  weight: "400 900",
  declarations: [{ prop: "font-stretch", value: "100% 125%" }],
  variable: "--font-archivo",
  display: "swap",
});

export function rootMetadata(lang: Lang): Metadata {
  const { t } = getWords(lang);
  const title = `Abdul Manan Malik | ${t("Senior Front-End Developer")}`;
  return {
    metadataBase: new URL(SITE_URL),
    ...pageMetadata(lang, {
      path: "/",
      title,
      description: t(
        "I make heavy data feel light. Senior front-end developer working in React, Next.js, TypeScript and data visualization, with more than five years of shipped products.",
      ),
      type: "website",
      image: { url: "/og/home.png", alt: title },
    }),
  };
}

/** The letters Archivo lacks. Asked for early, so headlines don't change shape. */
const extraFonts: Partial<Record<Lang, string[]>> = {
  de: ["archivo-europe"],
  es: ["archivo-europe"],
  ru: ["cyrillic"],
  hi: ["devanagari-900", "devanagari-500"],
  ar: ["arabic"],
};

export const viewport: Viewport = { themeColor: "#0e0e12" };

/** The document around every page, in one language. */
export default function Root({
  lang,
  children,
}: {
  lang: Lang;
  children: React.ReactNode;
}) {
  return (
    // The script below may add data-theme and data-early before React starts
    <html
      lang={lang}
      dir={languages[lang].dir}
      data-scroll-behavior="smooth"
      className={archivo.variable}
      suppressHydrationWarning
    >
      {/* This is the root layout, shared by app/(en) and app/[lang] */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        {extraFonts[lang]?.map((name) => (
          <link
            key={name}
            rel="preload"
            href={`/fonts/${name}.woff2`}
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          />
        ))}
        <script dangerouslySetInnerHTML={{ __html: NIGHT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: EARLY_SCRIPT }} />
      </head>
      <body className="antialiased">
        <noscript>
          <style>{`[data-needs-script]{display:none!important}`}</style>
        </noscript>
        {children}
      </body>
      {/* <script
        src="https://mcp-server-ai-powered-chat-bot.vercel.app/embed/pk_live_bc39ea942635fb2ba09d1e836a667210/loader.js"
        async
      ></script> */}
    </html>
  );
}
