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
    <section id="skills" className="relative bg-paper gutter py-28 md:py-48">
      <Reveal>
        <h2 className="display huge">What I work with</h2>
      </Reveal>
      <dl className="mt-14 md:mt-28 md:ml-[33vw] grid gap-8 md:gap-11">
        {categories.map((cat) => (
          <div key={cat.label}>
            <dt className="font-extrabold text-[1.25em]">{cat.label}</dt>
            <dd className="mt-1 max-w-[46ch]">{cat.tags.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
