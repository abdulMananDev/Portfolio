import { msg } from "@/lib/i18n/words";

export type SkillId =
  "react" | "design" | "data" | "speed" | "access" | "testing" | "live";

type Pair = readonly [background: string, text: string];

export type Skill = {
  id: SkillId;
  name: string;
  /** Straight from the resume in public/resume. Add nothing that is not there. */
  tools: string[];
  /** What it does, and what the screen loses without it */
  on: string;
  off: string;
  /** Case studies that show it */
  seen: string[];
  day: Pair;
  night: Pair;
};

const INK = "#0e0e12";

export const skills: Skill[] = [
  {
    id: "react",
    name: msg("React and Next.js"),
    tools: [
      "React",
      "Next.js (SSR)",
      "TypeScript",
      "JavaScript (ES6+)",
      "Redux Toolkit",
      "RTK Query",
      "Context API",
    ],
    on: msg(
      "Builds everything on this screen and makes it answer. Press Online or Shop.",
    ),
    off: msg("No React, no page. This is all your customers get."),
    seen: ["leadvector", "indonesia-dashboard"],
    day: ["#1f35ff", "#ffffff"],
    night: ["#0b1466", "#ffffff"],
  },
  {
    id: "design",
    name: msg("CSS and design"),
    tools: [
      "HTML5",
      "CSS3",
      "Material UI",
      "Ant Design",
      "Atomic Design",
      "Responsive Design",
    ],
    on: msg("Shows people where to look first."),
    off: msg("It still works, chart and all. Nobody wants to use it."),
    seen: ["new-fast-tea", "leadvector"],
    day: ["#f7b6cf", INK],
    night: ["#4a1230", "#ffd3e4"],
  },
  {
    id: "data",
    name: msg("Charts and maps"),
    tools: ["D3.js", "Leaflet.js", "Recharts", "Chart.js", "react-simple-maps"],
    on: msg(
      "You can see the weekend is busiest and where the orders come from.",
    ),
    off: msg(
      "The same orders, as numbers. Which day was busiest? Which state?",
    ),
    seen: ["indonesia-dashboard", "territory-intelligence"],
    day: ["#bfe3f2", INK],
    night: ["#0b2f42", "#d3eefa"],
  },
  {
    id: "speed",
    name: msg("Speed"),
    tools: ["Web Workers", "Code Splitting", "Lazy Loading", "Core Web Vitals"],
    on: msg("Everything is there when you arrive."),
    off: msg(
      "Everything arrives late and pushes the rest around. Press Online and wait again.",
    ),
    seen: ["territory-intelligence"],
    day: ["#ff4b1f", INK],
    night: ["#3a1206", "#ffc4ae"],
  },
  {
    id: "access",
    name: msg("Accessibility"),
    tools: ["WCAG", "axe-core"],
    on: msg("Everyone can read it, and it works from the keyboard."),
    off: msg(
      "The words fade and the keyboard outline is gone. Many people are now locked out.",
    ),
    seen: ["indonesia-dashboard"],
    day: ["#0d4a35", "#ffe3a3"],
    night: ["#06281c", "#ffe3a3"],
  },
  {
    id: "testing",
    name: msg("Testing"),
    tools: ["Jest", "React Testing Library", "Playwright"],
    on: msg("Mistakes are caught before your customers see them."),
    off: msg(
      "The total is broken and Wednesday came twice. A customer finds it first.",
    ),
    seen: [],
    day: ["#c8102e", "#ffffff"],
    night: ["#5c0514", "#ffffff"],
  },
  {
    id: "live",
    name: msg("Live data"),
    tools: ["WebRTC", "REST APIs", "Membrane"],
    on: msg("New orders show up as they come in."),
    off: msg("The screen is stuck on yesterday."),
    seen: ["upliftarray", "leadvector"],
    day: [INK, "#ffffff"],
    night: ["#050507", "#ffffff"],
  },
];

export const daily = {
  id: "daily",
  name: msg("Every day"),
  tools: ["Git", "GitHub", "Jira", "Agile/Scrum"],
  day: ["#ffc72e", INK] as Pair,
  night: ["#332500", "#ffd35c"] as Pair,
};
