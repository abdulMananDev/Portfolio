"use client";
import { useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { projects } from "@/lib/projects";
import Speak, { useWords } from "./language/Speak";
import Nav from "./Nav";
import { languages, splitPath } from "@/lib/i18n/languages";
import type { Messages } from "@/lib/i18n/words";

const noSubscribe = () => () => {};

/** `messages` holds every language, because the address decides which one it is. */
export default function NotFound({
  messages,
}: {
  messages: Record<string, Messages>;
}) {
  // This page is prerendered once, so the requested path is only known in the browser.
  const pathname = useSyncExternalStore(
    noSubscribe,
    () => window.location.pathname,
    () => "",
  );
  const { lang } = splitPath(pathname);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = languages[lang].dir;
  }, [lang]);

  return (
    <Speak lang={lang} messages={messages[lang] ?? {}}>
      <DeadLink pathname={pathname} />
    </Speak>
  );
}

function DeadLink({ pathname }: { pathname: string }) {
  const { t, rich, to } = useWords();
  return (
    <>
      <Nav />
      <main className="min-h-[100svh] sunny gutter pt-24 pb-10 flex flex-col justify-between gap-14 overflow-clip">
        <h1 className="display text-[clamp(72px,21vw,430px)]">
          {rich("Dead {link}", {
            link: <span className="block">{t("link")}</span>,
          })}
        </h1>
        <div className="grid lg:grid-cols-[33vw_minmax(0,1fr)] gap-10 lg:gap-0">
          <div>
            <p className="max-w-[30ch] break-words">
              {rich(
                "There's nothing at {address}. It moved, or it never shipped.",
                {
                  address: pathname ? <bdi>{pathname}</bdi> : t("this address"),
                },
              )}
            </p>
            <Link href={to("/")} className="btn mt-6">
              {t("Go home")}
            </Link>
          </div>
          <ul className="flex flex-wrap gap-x-8 gap-y-1 font-extrabold text-[clamp(20px,2.4vw,42px)] leading-tight tracking-[-0.02em]">
            {projects.map((p) => (
              <li key={p.slug}>
                <Link
                  href={to(`/work/${p.slug}`)}
                  className="link inline-block py-1"
                >
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </>
  );
}
