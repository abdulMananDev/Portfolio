type Pair = [background: string, text: string];

export type Project = {
  slug: string;
  title: string;
  kind: string;
  role: string;
  /** Poster copy. Ends by explaining what the drawing counts or shows. */
  description: string;
  tech: string[];
  /** Colours the project owns on its poster, its island and its case study */
  bg: string;
  fg: string;
  accent: string;
  onAccent: string;
  deep: string;
  onDeep: string;
  /** The same colours after dark: poster, accent section, deep section */
  night: { bg: Pair; accent: Pair; deep: Pair };
  /** Paper colours of the island, shore to summit */
  island: [string, string];
  links: { label: string; href: string }[];
};

const INK = "#0e0e12";

export const projects: Project[] = [
  {
    slug: "sayline",
    title: "Sayline",
    kind: "AI SaaS",
    role: "Founder, solo full stack",
    description:
      "An AI chat assistant that keeps brands on-message. However a question arrives, the answer comes back in the brand’s approved voice.",
    tech: ["Next.js", "TypeScript", "Supabase", "Gemini", "Upstash Redis"],
    bg: INK,
    fg: "#ffffff",
    accent: "#1f35ff",
    onAccent: "#ffffff",
    deep: "#26262f",
    onDeep: "#ffffff",
    night: {
      bg: ["#050507", "#ffffff"],
      accent: ["#0d1875", "#ffffff"],
      deep: ["#16161d", "#ffffff"],
    },
    island: ["#17171d", "#f4f4f8"],
    links: [
      {
        label: "Live app",
        href: "https://mcp-server-ai-powered-chat-bot.vercel.app/",
      },
    ],
  },
  {
    slug: "new-fast-tea",
    title: "New Fast Tea",
    kind: "Food brand",
    role: "Whole UI, online brand, SEO and AI search",
    description:
      "A food-safety advisory hit one batch and put the whole brand in doubt. I built the site that answers with signed lab reports. Seven plumes for seven dyes tested in Batch 14, none detected.",
    tech: ["Next.js", "TypeScript", "MDX", "Zod"],
    bg: "#0d4a35",
    fg: "#ffe3a3",
    accent: "#f2a81d",
    onAccent: "#062a1d",
    deep: "#062a1d",
    onDeep: "#ffe3a3",
    night: {
      bg: ["#06281c", "#ffe3a3"],
      accent: ["#3d2a00", "#ffd98a"],
      deep: ["#031710", "#ffe3a3"],
    },
    island: ["#0d4a35", "#f2c25a"],
    links: [{ label: "Live site", href: "https://newfasttea.com" }],
  },
  {
    slug: "territory-intelligence",
    title: "Territory Intelligence",
    kind: "Enterprise maps",
    role: "Frontend lead, client project",
    description:
      "The map took about 60 seconds to load. I got it to about 10. Sixty territories, one for each second it used to take; ten are left lit.",
    tech: ["D3.js", "Leaflet.js", "jQuery", "Bootstrap", ".NET Core"],
    bg: "#bfe3f2",
    fg: INK,
    accent: "#ff4b1f",
    onAccent: INK,
    deep: "#0b2f42",
    onDeep: "#dff3fb",
    night: {
      bg: ["#0b2f42", "#d3eefa"],
      accent: ["#5c1a08", "#ffd2c2"],
      deep: ["#061c28", "#dff3fb"],
    },
    island: ["#e23a10", "#ffd9c0"],
    links: [],
  },
  {
    slug: "leadvector",
    title: "LeadVector AI",
    kind: "AI sales platform",
    role: "Marketing site and production app",
    description:
      "Dashboards that turn AI lead scores into pictures a sales team can act on. Every arrow points to the lead worth calling.",
    tech: ["Next.js", "React", "Membrane"],
    bg: "#ffc72e",
    fg: INK,
    accent: "#1f35ff",
    onAccent: "#ffffff",
    deep: "#2b2200",
    onDeep: "#ffe9a8",
    night: {
      bg: ["#332500", "#ffd35c"],
      accent: ["#0d1875", "#ffffff"],
      deep: ["#1a1300", "#ffe9a8"],
    },
    island: ["#e09a00", "#fff0b8"],
    links: [
      { label: "Marketing site", href: "https://leadvector.ai" },
      { label: "App", href: "https://app.leadvector.ai" },
    ],
  },
  {
    slug: "indonesia-dashboard",
    title: "Indonesia Digital Economy",
    kind: "Government data",
    role: "Live at Bappenas",
    description:
      "A dashboard tracking the digital economy across all 34 provinces, built to WCAG 2.1 AA. One line for each province.",
    tech: ["React", "D3.js", "Leaflet.js", "REST APIs"],
    bg: "#c8102e",
    fg: "#ffffff",
    accent: "#ffb3bd",
    onAccent: "#4a0310",
    deep: "#4a0310",
    onDeep: "#ffd9de",
    night: {
      bg: ["#5c0514", "#ffffff"],
      accent: ["#7a1024", "#ffd9de"],
      deep: ["#2e020a", "#ffd9de"],
    },
    island: ["#a80a24", "#ffc4cc"],
    links: [{ label: "Live app", href: "https://idie.bappenas.go.id/" }],
  },
  {
    slug: "upliftarray",
    title: "UpliftArray",
    kind: "Student wellbeing",
    role: "Onboarding, access control, live video",
    description:
      "A campus platform where students and counselors meet over private video calls. Two people, one connection.",
    tech: ["React", "WebRTC", "Playwright"],
    bg: "#f7b6cf",
    fg: INK,
    accent: "#1f35ff",
    onAccent: "#ffffff",
    deep: "#5a0b22",
    onDeep: "#ffdbe8",
    night: {
      bg: ["#4a1230", "#ffd3e4"],
      accent: ["#0d1875", "#ffffff"],
      deep: ["#2b0512", "#ffdbe8"],
    },
    island: ["#e0568a", "#ffe6ef"],
    links: [],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** The project after this one, wrapping around. */
export function nextProject(slug: string): Project {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
