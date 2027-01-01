import { msg } from "./i18n/words";

export type BuiltBlock = {
  heading: string;
  paragraph?: string;
  bullets?: string[];
};

/** Titles, colours and links live in lib/projects.ts under the same slug. */
export type CaseStudy = {
  slug: string;
  problemTitle: string;
  outcomeTitle: string;
  summary: string;
  overview: string;
  problem: string;
  builtBlocks: BuiltBlock[];
  outcome: string;
  /** Highlight and the text on it, for the drawings on each ground */
  ink: Record<"ground" | "accent" | "deep", [string, string]>;
};

const BLUE: [string, string] = ["var(--art-blue)", "var(--on-art)"];
const RED: [string, string] = ["var(--art-red)", "var(--on-art)"];
const on = (paper: string): [string, string] => [paper, "#0e0e12"];

export const caseStudies: CaseStudy[] = [
  {
    slug: "sayline",
    ink: { ground: BLUE, accent: on("#ffc72e"), deep: BLUE },
    problemTitle: msg("An AI can’t go off-script"),
    outcomeTitle: msg("Live, with its first brand on board."),
    summary: msg(
      "A multi-tenant brand compliance SaaS with an AI chat assistant, designed, built and run solo, from database to embeddable widget.",
    ),
    overview: msg(
      "Sayline gives brands an AI chat assistant that stays on-brand and compliant. Each brand is a tenant: Sayline ingests its content, and the assistant answers customers through a widget the brand embeds on its own site. I'm the solo founder, so I own everything: product, frontend, backend, database design, security and infrastructure.",
    ),
    problem: msg(
      "An AI assistant speaking for a brand can't go off-script, and in a multi-tenant product one brand's data must never leak into another's answers. On top of that, LLM calls cost real money, so one noisy tenant or a scripted abuser on a public widget could burn through the budget. The challenge was building strict tenant isolation and cost control into the foundation, not bolting them on later.",
    ),
    builtBlocks: [
      {
        heading: msg("Tenant isolation at the database layer"),
        paragraph: msg(
          "The app connects to Postgres through a restricted role (app_user) with Row Level Security policies, so tenant scoping is enforced by the database itself, not just application code. A bug in a query can't return another tenant's data.",
        ),
      },
      {
        heading: msg("Cost and abuse controls"),
        bullets: [
          msg(
            "Per-tenant daily LLM caps, so no single brand can run up unbounded model costs.",
          ),
          msg(
            "Layered rate limiting on Upstash Redis, protecting the public widget endpoints from abuse.",
          ),
        ],
      },
      {
        heading: msg("Content ingestion and delivery"),
        bullets: [
          msg(
            "Hybrid web scraper: Cheerio handles structured pages quickly, and Gemini handles the messy ones, turning a brand's site into clean knowledge for the assistant.",
          ),
          msg("Embeddable chat widget that brands drop onto their own sites."),
          msg("Three-tier pricing built into the product from day one."),
        ],
      },
    ],
    outcome: msg(
      "Sayline is deployed and live, with its first pilot tenant onboarded. It's the project where I took full ownership beyond the frontend: schema design, security policies, API limits and infrastructure.",
    ),
  },
  {
    slug: "territory-intelligence",
    ink: { ground: on("#ff4b1f"), accent: on("#bfe3f2"), deep: on("#ff4b1f") },
    problemTitle: msg("The map froze the browser"),
    outcomeTitle: msg("From 60 seconds to 10."),
    summary: msg(
      "Enterprise sales-optimization suite with interactive maps, custom analytics composition and territory modeling on 200k+ row datasets.",
    ),
    overview: msg(
      "A sales-optimization platform that ingests CRM data from Excel, APIs or direct exports and transforms it into territory analytics, custom dashboards, and interactive maps. I led the frontend, owning the UI architecture across three distinct product surfaces, and the performance work that made enterprise-scale datasets usable in the browser.",
    ),
    problem: msg(
      "Rendering a 200,000-row dataset on an interactive map locked the browser for roughly a minute. For a sales tool used daily by enterprise teams, that wasn't usable. It was a tool people avoided. The challenge wasn't just speed; it was making the data feel responsive at scale, on a legacy jQuery + Bootstrap stack where modern rendering optimizations don't come for free.",
    ),
    builtBlocks: [
      {
        heading: msg("No single fix"),
        bullets: [
          msg(
            "Fewer markers: the map draws about 600 at each zoom level and adds the next batch as you zoom in.",
          ),
          msg(
            "Web Workers: the heavy calculations moved off the main thread, so the page no longer froze while they ran.",
          ),
          msg("Smaller responses: I trimmed the data the API sends."),
          msg(
            "Connections: I cleared an HTTP/1.1 bottleneck that was holding requests in a queue.",
          ),
        ],
      },
      {
        heading: msg("Three products, one codebase"),
        bullets: [
          msg(
            "Optimization: territory modeling that generates territories from statistical inputs (target territory count, optimization metric).",
          ),
          msg(
            "Visualization: bar, line, and thematic heatmap views with custom-metric composition. Users build derived metrics (e.g. revenue-per-capita filtered by region and time window) and drill down by clicking a state on a thematic map to surface that region's data.",
          ),
          msg(
            "Lead routing: a custom rule builder where users define routing logic through a drag-to-reorder interface.",
          ),
        ],
      },
      {
        heading: msg("Architecture decisions"),
        bullets: [
          msg(
            "Models and reports load inside iframes to isolate them from the main dashboard, preventing heavy widgets from blocking the primary render.",
          ),
          msg(
            "A customizable scoreboard lets managers compose multiple reports side-by-side as widgets and share across the team.",
          ),
          msg(
            "Models and reports support public/private visibility and sharing between managers and salespeople.",
          ),
        ],
      },
    ],
    outcome: msg(
      "Going from 60 seconds to 10 made the map a daily-use tool instead of an avoided one. The three-product architecture let one codebase serve different user workflows without forking: optimization for analysts, visualization for managers, lead routing for sales ops.",
    ),
  },
  {
    slug: "leadvector",
    ink: { ground: BLUE, accent: on("#ffc72e"), deep: on("#ffc72e") },
    problemTitle: msg("Nobody acts on raw AI scores"),
    outcomeTitle: msg("People act on pictures, not tables."),
    summary: msg(
      "SaaS lead-management platform: a marketing site and a production app that turn AI-generated lead data into actionable infographics.",
    ),
    overview: msg(
      "A SaaS lead-management platform with two surfaces: a marketing site at leadvector.ai and a production application at app.leadvector.ai. I built the frontend across both: the public site in Next.js, the application in React.",
    ),
    problem: msg(
      "The AI engine produced rich lead-scoring data, but raw model output isn't usable by business users. They needed clear, scannable infographics, not data tables. The challenge was designing dashboards that bridged the AI engine and non-technical users, and integrating third-party services (like Membrane) to extend client workflows without bloating the interface.",
    ),
    builtBlocks: [
      {
        heading: msg("Scores you can see"),
        bullets: [
          msg(
            "Dashboards that transform complex AI-generated lead data into clear, actionable infographics for end users.",
          ),
        ],
      },
      {
        heading: msg("Plugs into their tools"),
        bullets: [
          msg(
            "Third-party integrations (including Membrane) extending application functionality and streamlining client workflows.",
          ),
        ],
      },
      {
        heading: msg("Every screen size"),
        bullets: [
          msg(
            "Responsive, user-friendly interfaces across both the marketing site and the production app, the layer that bridges the AI engine and business users.",
          ),
        ],
      },
    ],
    outcome: msg(
      "Both surfaces ship in production. The dashboard layer is what drives engagement: users land on infographics, not raw data, and act on them.",
    ),
  },
  {
    slug: "indonesia-dashboard",
    ink: { ground: on("#ffb3bd"), accent: RED, deep: RED },
    problemTitle: msg("50,000 rows, usable by everyone"),
    outcomeTitle: msg("Live, and used by the government."),
    summary: msg(
      "Government-commissioned platform tracking digital-economy KPIs across all 34 Indonesian provinces.",
    ),
    overview: msg(
      "A government-commissioned interactive dashboard built for Bappenas, tracking digital-economy KPIs across all 34 provinces of Indonesia. Used as a decision-support tool by government stakeholders.",
    ),
    problem: msg(
      "Visualizing 50,000+ row datasets in the browser without sacrificing interactivity, and doing it to WCAG 2.1 AA accessibility standards, since a government tool has to be usable by everyone. Choropleth maps at province granularity, real-time API feeds, and dataset sizes that would break a naive React render.",
    ),
    builtBlocks: [
      {
        heading: msg("A map that opens up"),
        bullets: [
          msg(
            "D3.js choropleth maps at province granularity with interactive drill-downs.",
          ),
        ],
      },
      {
        heading: msg("Only the rows in view"),
        bullets: [
          msg(
            "Virtualised rendering for 50,000+ row datasets, keeping the interface responsive at scale.",
          ),
        ],
      },
      {
        heading: msg("Live numbers"),
        bullets: [msg("Real-time REST API feeds for live KPI updates.")],
      },
      {
        heading: msg("Usable without a mouse"),
        bullets: [
          msg(
            "WCAG 2.1 AA compliance across the full interface: keyboard navigation, screen-reader support, contrast ratios.",
          ),
        ],
      },
    ],
    outcome: msg(
      "Live in production at idie.bappenas.go.id, used as a decision-support tool by government decision-makers across all 34 Indonesian provinces.",
    ),
  },
  {
    slug: "upliftarray",
    ink: { ground: RED, accent: on("#f7b6cf"), deep: on("#f7b6cf") },
    problemTitle: msg("Three roles, no leaks"),
    outcomeTitle: msg("A private place to ask for help."),
    summary: msg(
      "A counselor–student wellbeing platform with role-based access, scheduling, and in-app WebRTC video calls for campus mental-health support.",
    ),
    overview: msg(
      "A platform connecting college students with counselors for mental-health support with stress, anxiety and depression. Students browse and choose a counselor they're comfortable with, then communicate and meet through the platform. I worked across onboarding, access control, and the real-time meeting features.",
    ),
    problem: msg(
      "Three distinct user types (student, counselor, admin), each needing access to a different slice of the system. A counselor shouldn't see another counselor's session notes. A student shouldn't see the admin dashboard. Role enforcement had to be airtight on both UI and server. Layered on top of that: real-time video calls reliable enough for an actual counseling session.",
    ),
    builtBlocks: [
      {
        heading: msg("Each role, its own doors"),
        bullets: [
          msg(
            "Role-based access enforced on both the UI and the server, scoping each role to only the resources their role permits.",
          ),
        ],
      },
      {
        heading: msg("From sign-up to a booked session"),
        bullets: [
          msg(
            "Onboarding flows tailored to each role: students browse and select counselors, counselors set availability, admins manage the system.",
          ),
          msg("Session scheduling with calendar integration."),
        ],
      },
      {
        heading: msg("Calls that connect"),
        bullets: [
          msg(
            "In-app video calls built on WebRTC, with signaling for reliable connection across networks.",
          ),
        ],
      },
      {
        heading: msg("Tested start to finish"),
        bullets: [
          msg(
            "End-to-end test coverage with Playwright across the critical flows.",
          ),
        ],
      },
    ],
    outcome: msg(
      "A platform where students and counselors meet, schedule, and connect for mental-health support, with the role boundaries and session reliability the use case demands.",
    ),
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((cs) => cs.slug === slug);
}
