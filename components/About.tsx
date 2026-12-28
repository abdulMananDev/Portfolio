import Reveal from "./Reveal";
import { SOCIAL_LINKS } from "@/lib/site";

const meta = [
  { label: "Location", value: "Delhi, India, remote-ready" },
  { label: "Timezone", value: "IST (UTC+5:30), flexible" },
  { label: "Education", value: "B.Tech CS, GPA 8.45" },
  {
    label: "Email",
    value: "malikmanan97@gmail.com",
    href: "mailto:malikmanan97@gmail.com",
  },
  {
    label: "LinkedIn",
    value: "abdul-manan-malik",
    href: SOCIAL_LINKS.linkedin,
  },
  { label: "GitHub", value: "abdulMananDev", href: SOCIAL_LINKS.github },
  {
    label: "Award",
    value:
      "Best Front-End Developer, Q1 2022, recognized by clients and auditors",
  },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-32 gutter pb-28 md:pb-44">
      <Reveal>
        <h2 className="display text-[clamp(40px,7vw,112px)] mb-14 md:mb-24">
          Based in Delhi, built for remote
        </h2>
      </Reveal>
      <div className="grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-16 lg:gap-20">
        <Reveal className="space-y-6 text-xl md:text-2xl leading-relaxed max-w-[56ch]">
          <p>
            I&apos;m a senior front-end developer with 5+ years of experience
            turning complex requirements into clean, fast and maintainable web
            applications.
          </p>
          <p>
            My niche is where data visualization meets performance engineering.
            I&apos;ve built government dashboards for Indonesia, multilingual
            SaaS platforms for international markets, and component libraries
            used by teams of 10+.
          </p>
          <p>
            I work best in collaborative, remote-first teams where shipping fast
            and iterating faster is the norm.
          </p>
        </Reveal>
        <dl className="text-lg">
          {meta.map((item) => (
            <Reveal
              key={item.label}
              y={12}
              className="border-t border-rule py-4 grid grid-cols-[110px_minmax(0,1fr)] gap-4"
            >
              <dt className="text-body">{item.label}</dt>
              <dd className="font-medium break-words">
                {item.href ? (
                  <a
                    href={item.href}
                    {...(item.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="link"
                  >
                    {item.value}
                  </a>
                ) : (
                  item.value
                )}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
