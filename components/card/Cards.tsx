"use client";
import Link from "next/link";
import {
  type CSSProperties,
  type PointerEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import { useWords } from "@/components/language/Speak";
import { art } from "@/lib/art";
import { projects } from "@/lib/projects";
import { SOCIAL_LINKS } from "@/lib/site";
import { skin } from "@/lib/skin";
import css from "./card.module.css";

const EMAIL = "malikmanan97@gmail.com";
const FIRST = "leadvector";

export default function Cards() {
  const { t, to, rich } = useWords();
  // Front card first
  const [hand, setHand] = useState(() => [
    FIRST,
    ...projects.map((p) => p.slug).filter((s) => s !== FIRST),
  ]);
  /** The card being pulled out, and where in the hand it came from */
  const [pulled, setPulled] = useState<{ slug: string; from: number }>();
  const [near, setNear] = useState(false);
  const [copied, setCopied] = useState(false);
  const deck = useRef<HTMLDivElement>(null);
  const email = useRef<HTMLAnchorElement>(null);
  const front = projects.find((p) => p.slug === hand[0])!;

  useEffect(() => {
    const seen = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        seen.disconnect();
        setNear(true);
      },
      { rootMargin: "800px" },
    );
    seen.observe(deck.current!);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 2500);
    return () => clearTimeout(id);
  }, [copied]);

  const pick = (slug: string) => {
    if (slug === hand[0]) return;
    setPulled({ slug, from: hand.indexOf(slug) });
    setHand([slug, ...hand.filter((s) => s !== slug)]);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      // Copying was refused, so select the address for the visitor instead
      getSelection()?.selectAllChildren(email.current!);
    }
  };

  const tilt = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const b = el.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - 0.5;
    const y = (e.clientY - b.top) / b.height - 0.5;
    el.style.setProperty("--tx", `${(-y * 7).toFixed(2)}deg`);
    el.style.setProperty("--ty", `${(x * 9).toFixed(2)}deg`);
  };
  const level = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.removeProperty("--tx");
    e.currentTarget.style.removeProperty("--ty");
  };

  return (
    <>
      <div
        ref={deck}
        className={css.deck}
        onPointerMove={tilt}
        onPointerLeave={level}
      >
        {projects.map((p) => {
          const rank = hand.indexOf(p.slug);
          const { viewBox, draw } = art[p.slug];
          return (
            <div
              key={p.slug}
              className={css.slot}
              data-front={rank === 0 || undefined}
              data-pulled={pulled?.slug === p.slug || undefined}
              style={
                {
                  "--rank": rank,
                  "--from": projects.length - (pulled?.from ?? 0),
                  "--top": projects.length - rank,
                } as CSSProperties
              }
              onClick={() => pick(p.slug)}
            >
              <div
                className={`skin ${css.card}`}
                style={skin([p.bg, p.fg], p.night.bg, [p.accent, p.onAccent])}
                inert={rank !== 0}
              >
                <div className={css.words}>
                  <div>
                    <p lang="en" className={`display ${css.name}`}>
                      Abdul Manan Malik
                    </p>
                    <p className={css.role}>
                      {t("Senior Front-End Developer")}
                    </p>
                  </div>
                  <div>
                    <a
                      ref={rank === 0 ? email : undefined}
                      href={`mailto:${EMAIL}`}
                      className={`link ${css.email}`}
                    >
                      {EMAIL}
                    </a>
                    <div className={css.row}>
                      <button
                        type="button"
                        className="btn"
                        onClick={copy}
                        data-needs-script
                      >
                        <span aria-live="polite">
                          {t(copied && rank === 0 ? "Copied" : "Copy email")}
                        </span>
                      </button>
                      <a
                        className={`link ${css.social}`}
                        href={SOCIAL_LINKS.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        LinkedIn
                      </a>
                      <a
                        className={`link ${css.social}`}
                        href={SOCIAL_LINKS.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        GitHub
                      </a>
                    </div>
                    <p className={css.place}>
                      {t("Delhi, India. Remote, 7am to 11pm.")}
                    </p>
                  </div>
                </div>
                <div className={css.picture}>
                  {near && (
                    <svg
                      viewBox={viewBox}
                      className="art"
                      aria-hidden
                      dangerouslySetInnerHTML={{ __html: draw(t) }}
                    />
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className={css.picker} data-needs-script>
        <p className="font-extrabold">{t("Pick a card")}</p>
        <div
          className={css.swatches}
          role="group"
          aria-label={t("Pick a card")}
        >
          {projects.map((p) => (
            <button
              key={p.slug}
              type="button"
              aria-label={p.title}
              aria-pressed={p.slug === hand[0]}
              onClick={() => pick(p.slug)}
              className="skin"
              style={skin([p.bg, p.accent], [p.night.bg[0], p.accent])}
            />
          ))}
        </div>
        <p>
          {rich("Colours from {project}", {
            project: (
              <Link href={to(`/work/${front.slug}`)} className="link">
                {front.title}
              </Link>
            ),
          })}
        </p>
      </div>
    </>
  );
}
