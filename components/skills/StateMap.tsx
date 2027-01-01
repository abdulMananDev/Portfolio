"use client";
import { useEffect, useState } from "react";
import { useWords } from "@/components/language/Speak";
import css from "./skills.module.css";

type States = [name: string, path: string][];

/** Kept once loaded, so the map never blinks when a switch brings it back */
let loaded: States = [];

/** Shares a total between the states, so the map always adds up to the number beside it */
function share(total: number, count: number, shift: number) {
  const weight = (i: number) => 1 + ((i * 7 + shift * 5 + 3) % 11);
  let all = 0;
  for (let i = 0; i < count; i++) all += weight(i);
  let sum = 0;
  let given = 0;
  return Array.from({ length: count }, (_, i) => {
    sum += weight(i);
    const upTo = Math.round((sum / all) * total);
    const n = upTo - given;
    given = upTo;
    return n;
  });
}

type Props = {
  total: number;
  /** The state of every order that came in since the page opened, part of the total */
  fresh: string[];
  /** Changes the made-up numbers with the channel */
  shift: number;
  /** The state the latest order came from */
  lit?: string;
  /** No CSS: draw with what the browser has */
  plain: boolean;
};

/** Orders by state. The outlines load on their own, so the page opens without them. */
export default function StateMap({ total, fresh, shift, lit, plain }: Props) {
  const { t, rich } = useWords();
  const [states, setStates] = useState(loaded);
  const [at, setAt] = useState<string>();
  useEffect(() => {
    let here = true;
    import("@/lib/us-states").then((m) => {
      loaded = m.states;
      if (here) setStates(m.states);
    });
    return () => {
      here = false;
    };
  }, []);

  const orders = share(total - fresh.length, states.length, shift).map(
    (n, i) => n + fresh.filter((s) => s === states[i][0]).length,
  );
  const most = Math.max(1, ...orders);
  const n = orders[states.findIndex(([name]) => name === at)];

  return (
    <div className={plain ? undefined : css.place}>
      <svg
        viewBox="0 0 975 610"
        role="img"
        aria-label={t(
          "Map of the United States, darker where there are more orders",
        )}
        className={plain ? undefined : css.map}
        {...(plain && { width: "46%" })}
        onPointerOver={(e) =>
          setAt((e.target as Element).getAttribute("data-name") ?? undefined)
        }
        // A finger always leaves, so a tapped state stays picked
        onPointerLeave={(e) => e.pointerType === "mouse" && setAt(undefined)}
      >
        {states.map(([name, d], i) => (
          <path
            key={name}
            d={d}
            data-name={name}
            data-lit={name === (at ?? lit) || undefined}
            fillOpacity={0.15 + (orders[i] / most) * 0.85}
          />
        ))}
      </svg>
      <p className={plain ? undefined : css.which}>
        {at ? (
          <>
            <b>{t(at)}</b> {rich(n === 1 ? "{n} order" : "{n} orders", { n })}
          </>
        ) : (
          t("Pick a state")
        )}
      </p>
    </div>
  );
}
