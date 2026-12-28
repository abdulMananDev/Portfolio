import Reveal from "./Reveal";

const categories = [
  {
    label: "Core Stack",
    tags: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript ES6+",
      "HTML5",
      "CSS3",
    ],
  },
  {
    label: "State & Data",
    tags: [
      "Redux Toolkit",
      "RTK Query",
      "Context API",
      "React Hooks",
      "REST APIs",
    ],
  },
  {
    label: "Visualization",
    tags: [
      "D3.js",
      "Leaflet.js",
      "Choropleth Maps",
      "Heat Maps",
      "Interactive Charts",
    ],
  },
  {
    label: "Testing & Quality",
    tags: [
      "Jest",
      "React Testing Library",
      "ESLint",
      "Prettier",
      "Code Reviews",
    ],
  },
  {
    label: "Styling & UI",
    tags: [
      "Tailwind CSS",
      "Material UI",
      "Ant Design",
      "Atomic Design",
      "Storybook",
    ],
  },
  {
    label: "Build & DevOps",
    tags: ["Webpack", "Vite", "Babel", "CI/CD", "GitHub", "Agile / Scrum"],
  },
  {
    label: "Performance & Quality",
    tags: [
      "Core Web Vitals",
      "WCAG Accessibility",
      "SEO",
      "Lazy Loading",
      "Code Splitting",
      "Web Workers",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="bg-ink text-white gutter py-28 md:py-44">
      <Reveal>
        <h2 className="display text-[clamp(40px,7vw,112px)] mb-14 md:mb-24">
          What I work with
        </h2>
      </Reveal>
      <dl>
        {categories.map((cat) => (
          <Reveal
            key={cat.label}
            className="border-t border-white/25 py-6 md:py-8 grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-2 lg:gap-20 items-baseline"
          >
            <dt className="text-lg text-white/70">{cat.label}</dt>
            <dd className="text-2xl md:text-[32px] font-medium leading-[1.25] tracking-tight">
              {cat.tags.join(", ")}
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
