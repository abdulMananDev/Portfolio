import type { ReactNode } from "react";

/** One cut-paper sign per card. Straight edges only, in the card's text colour. */
export const icons: Record<string, ReactNode> = {
  react: (
    <path d="M22 12 6 32l16 20h10L16 32l16-20zM42 12l16 20-16 20H32l16-20-16-20z" />
  ),
  design: <path d="M6 6h32v32H6zM44 20h14v38H20V44h24z" />,
  data: <path d="M6 36h12v22H6zM26 20h12v38H26zM46 6h12v52H46z" />,
  speed: <path d="M38 4 10 36h18l-4 24 30-34H35z" />,
  access: (
    <path
      fillRule="evenodd"
      d="M2 32 18 14h28l16 18-16 18H18zM32 20 20 32l12 12 12-12z"
    />
  ),
  testing: <path d="M4 34 14 24l12 12L50 10l10 10-34 36z" />,
  live: <path d="M2 28h14l8-20h6l10 34 6-14h16v8H50L42 58h-6L26 26l-4 10H2z" />,
  daily: (
    <path
      fillRule="evenodd"
      d="M4 10h10V4h8v6h20V4h8v6h10v50H4zM12 26h40v26H12zM20 32h10v10H20z"
    />
  ),
};
