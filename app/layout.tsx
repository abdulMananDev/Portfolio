import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import { NIGHT_SCRIPT } from "@/lib/night";
import { SITE_URL } from "@/lib/site";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const TITLE = "Abdul Manan Malik | Senior Front-End Developer";
const DESCRIPTION =
  "I make heavy data feel light. Senior front-end developer working in React, Next.js, TypeScript and data visualization, with more than five years of shipped products.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    type: "website",
    images: [{ url: "/og/home.png", width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = { themeColor: "#0e0e12" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // The script below may add data-theme before React starts
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={archivo.variable}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: NIGHT_SCRIPT }} />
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
