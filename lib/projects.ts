export type Project = {
  slug: string;
  title: string;
  kind: string;
  role: string;
  description: string;
  tech: string[];
  /** Poster ground and text colour, reused on the case study page */
  bg: string;
  fg: string;
  links: { label: string; href: string }[];
  /** Whether the site links to the case study page */
  caseStudy: boolean;
};

const INK = "#0e0e12";

export const projects: Project[] = [
  {
    slug: "sayline",
    title: "Sayline",
    kind: "AI SaaS",
    role: "Founder, solo full stack",
    description:
      "A multi-tenant brand compliance SaaS with an AI chat assistant. Brands embed a widget that answers in their approved voice. I own all of it: Next.js frontend, Postgres with row-level security, per-tenant LLM caps, rate limiting and a hybrid scraper.",
    tech: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Gemini",
      "Upstash Redis",
    ],
    bg: INK,
    fg: "#ffffff",
    links: [
      {
        label: "Live app",
        href: "https://mcp-server-ai-powered-chat-bot.vercel.app/",
      },
    ],
    caseStudy: true,
  },
  {
    slug: "territory-intelligence",
    title: "Territory Intelligence",
    kind: "Enterprise geospatial",
    role: "Frontend lead, client project",
    description:
      "A sales-optimization suite handling 200k+ row datasets. I cut map render time from about 60 seconds to about 10, and built the interactive maps, custom analytics and territory modeling.",
    tech: ["D3.js", "Leaflet.js", "jQuery", "Bootstrap", ".NET Core"],
    bg: "#bfe3f2",
    fg: INK,
    links: [],
    caseStudy: true,
  },
  {
    slug: "leadvector",
    title: "LeadVector AI",
    kind: "AI SaaS",
    role: "Marketing site and production app",
    description:
      "A lead-management platform. I built the dashboards that turn complex AI-generated lead data into clear infographics, with third-party integrations (Membrane) extending client workflows.",
    tech: ["Next.js", "React", "Responsive", "SEO"],
    bg: "#ffc72e",
    fg: INK,
    links: [
      { label: "Marketing site", href: "https://leadvector.ai" },
      { label: "App", href: "https://app.leadvector.ai" },
    ],
    caseStudy: false,
  },
  {
    slug: "indonesia-dashboard",
    title: "Indonesia Digital Economy",
    kind: "Government data visualization",
    role: "Live at Bappenas",
    description:
      "A government-commissioned dashboard tracking digital-economy KPIs across all 34 provinces. D3.js choropleths, real-time feeds and 50k+ row datasets rendered with virtualisation, to WCAG 2.1 AA.",
    tech: ["React", "D3.js", "Leaflet.js", "REST APIs", "WCAG"],
    bg: "#c8102e",
    fg: "#ffffff",
    links: [{ label: "Live app", href: "https://idie.bappenas.go.id/" }],
    caseStudy: false,
  },
  {
    slug: "upliftarray",
    title: "UpliftArray",
    kind: "Mental health",
    role: "Onboarding, access control, live video",
    description:
      "A counselor–student wellbeing platform for campus mental-health support. Role-based access across three user types, session scheduling and in-app WebRTC video calls, tested end to end with Playwright.",
    tech: ["React", "WebRTC", "RBAC", "Playwright"],
    bg: "#f7b6cf",
    fg: INK,
    links: [],
    caseStudy: true,
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** The next project with a linked case study, wrapping around. */
export function nextProject(slug: string): Project {
  const start = projects.findIndex((p) => p.slug === slug);
  for (let i = 1; i < projects.length; i++) {
    const p = projects[(start + i) % projects.length];
    if (p.caseStudy) return p;
  }
  return projects[0];
}
