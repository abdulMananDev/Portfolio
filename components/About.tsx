import Image, { type StaticImageData } from "next/image";
import Reveal from "./Reveal";
import { SOCIAL_LINKS } from "@/lib/site";

/**
 * Still to come from Manan. Both stay hidden until they are filled in:
 *   photo  import it from "@/public/manan.jpg" and assign it here
 *   notes  two or three true things that are not on the resume
 */
const photo = null as StaticImageData | null;
const notes: string[] = [];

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
    <section
      id="about"
      className="bg-ink text-white gutter py-28 md:py-44 overflow-clip"
    >
      <Reveal>
        <h2 className="display huge">Based in Delhi, built for remote</h2>
      </Reveal>
      {photo && (
        <Image
          src={photo}
          alt="Abdul Manan Malik"
          sizes="(max-width: 900px) 100vw, 66vw"
          className="mt-16 md:mt-28 md:ml-[33vw] w-screen max-w-none h-auto"
        />
      )}
      <div className="mt-14 md:mt-28 grid lg:grid-cols-[33vw_minmax(0,1fr)] gap-14 lg:gap-0">
        <dl className="lg:pr-10 grid gap-4 content-start text-base">
          {meta.map((item) => (
            <div key={item.label}>
              <dt className="font-extrabold">{item.label}</dt>
              <dd className="break-words">
                {item.href ? (
                  <a
                    href={item.href}
                    {...(item.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="link inline-block py-1"
                  >
                    {item.value}
                  </a>
                ) : (
                  item.value
                )}
              </dd>
            </div>
          ))}
        </dl>
        <div className="grid gap-7 max-w-[30em] text-[clamp(20px,2vw,34px)] leading-[1.3]">
          <p>
            I take complicated requirements and turn them into web apps that are
            clean, fast and easy to maintain. I&apos;ve done it for more than
            five years.
          </p>
          <p>
            I&apos;m at my best where data visualization meets performance.
            I&apos;ve built government dashboards for Indonesia, multilingual
            products for international markets, and component libraries used by
            teams of 10 or more.
          </p>
          <p>
            I like small, remote-first teams that ship early and improve
            quickly.
          </p>
          {notes.map((n) => (
            <p key={n}>{n}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
