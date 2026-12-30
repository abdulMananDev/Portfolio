"use client";
import { useEffect, useState } from "react";

type States = [name: string, path: string][];

/** Orders by state. The outlines load on their own, so the page opens without them. */
export default function StateMap({
  shift,
  lit,
  plain,
  className,
}: {
  /** Changes the made-up numbers with the channel */
  shift: number;
  lit?: string;
  plain: boolean;
  className?: string;
}) {
  const [states, setStates] = useState<States>([]);
  useEffect(() => {
    let here = true;
    import("@/lib/us-states").then((m) => here && setStates(m.states));
    return () => {
      here = false;
    };
  }, []);

  return (
    <svg
      viewBox="0 0 975 610"
      role="img"
      aria-label="Map of the United States, darker where there are more orders"
      className={className}
      {...(plain && { width: "46%" })}
    >
      {states.map(([name, d], i) => (
        <path
          key={name}
          d={d}
          data-lit={name === lit || undefined}
          fillOpacity={0.2 + (((i * 7 + shift * 5 + 3) % 11) / 10) * 0.8}
        />
      ))}
    </svg>
  );
}
