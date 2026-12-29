import type { CSSProperties } from "react";

type Pair = readonly [background: string, text: string];

/** Day and night colours for one block. Use with className="skin". */
export const skin = (day: Pair, night: Pair, button?: Pair) =>
  ({
    "--d-bg": day[0],
    "--d-fg": day[1],
    "--n-bg": night[0],
    "--n-fg": night[1],
    ...(button && { "--btn": button[0], "--on-btn": button[1] }),
  }) as CSSProperties;
