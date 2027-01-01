import Image from "next/image";
import DyeBands from "@/components/tea/DyeBands";
import Readers from "@/components/tea/Readers";
import css from "@/components/tea/tea.module.css";
import Footer from "@/components/footer/Footer";
import Nav from "@/components/Nav";
import NextPoster from "@/components/NextPoster";
import Poster from "@/components/Poster";
import Reveal from "@/components/Reveal";
import { teaFigures } from "@/components/work/figures";
import { getProject } from "@/lib/projects";
import { workMetadata } from "@/lib/site";

const project = getProject("new-fast-tea")!;
const summary =
  "One batch was banned and the whole brand got the blame. I built the website that helped this Assam tea win back trust.";

export const metadata = workMetadata(project.slug, project.title, summary);

const dates: { day: number; date: string; month: string; what: string }[] = [
  {
    day: 0,
    date: "25",
    month: "July",
    what: "Batch No. 12 packed, after the advisory",
  },
  {
    day: 12,
    date: "6",
    month: "August",
    what: "Samples sent to accredited labs",
  },
  {
    day: 17,
    date: "11",
    month: "August",
    what: "First signed report goes online",
  },
  {
    day: 134,
    date: "6",
    month: "December",
    what: "Lab finds none of the seven dyes in Batch No. 14",
  },
  {
    day: 154,
    date: "26",
    month: "December",
    what: "Batch No. 14 results go online",
  },
];

export default function NewFastTea() {
  return (
    <>
      <Nav />
      <main className={css.page}>
        <Poster project={project} as="h1" summary={summary} />

        {/* The surface of the tea: from here the page goes down into the glass */}
        <section className={css.tea}>
          <svg
            viewBox="0 0 1200 80"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0 44C180 -8 340 0 540 40S940 92 1200 26V81H0Z" />
          </svg>
          <Reveal>
            <h2 className="display huge">
              One batch was banned. The whole brand got the blame.
            </h2>
          </Reveal>
        </section>

        <section className={css.ask}>
          <h2 className="display">
            <span>Is New </span>
            <span>Fast Tea </span>
            <span>banned?</span>
          </h2>
        </section>

        <section className={css.calm}>
          <div>
            <p className={css.lead}>
              No. One batch was. But to anyone holding a packet, it was the same
              thing.
            </p>
            <p>
              In 2026 a food-safety advisory raised concern about synthetic
              colouring in Batch No. 10. It was banned and withdrawn. The doubt
              spread to every other packet, and customers asked for their money
              back.
            </p>
            <p>
              I made the whole UI. I also set up the brand&rsquo;s online
              presence, its SEO, and how AI assistants describe it.
            </p>
          </div>
          {teaFigures.doubt}
        </section>

        <section className={css.show}>
          <Reveal>
            <h2 className="display huge">
              Show the report. Don&rsquo;t make a promise.
            </h2>
          </Reveal>
          <p>
            Any brand can say its tea is safe. So the site opens like a tea
            brand, then hands you the evidence: which batch is on sale, what the
            lab tested, and the signed report to read yourself.
          </p>
          <div className={css.shots}>
            <Image
              src="/projects/new-fast-tea/home.jpg"
              alt="New Fast Tea homepage: The tea from the stall, at home"
              width={1800}
              height={1125}
              sizes="(max-width: 820px) 120vw, 92vw"
            />
            <div className={css.phone}>
              <Image
                src="/projects/new-fast-tea/mhome.jpg"
                alt="The homepage on a phone"
                width={780}
                height={1688}
                sizes="(max-width: 820px) 34vw, 22vw"
              />
            </div>
          </div>
        </section>

        <section className={css.dyes}>
          <header>
            <Reveal>
              <h2 className="display">Say what wasn&rsquo;t tested, too.</h2>
            </Reveal>
            <p>
              Seven dyes were tested in Batch No. 14, and none were detected. An
              eighth, tartrazine, wasn&rsquo;t on the lab&rsquo;s list. The site
              says so plainly, because hiding it would have undone everything
              else.
            </p>
          </header>
          <DyeBands />
        </section>

        <section className={css.find}>
          <Reveal>
            <h2 className="display">Make it easy to find.</h2>
          </Reveal>
          <div>
            <p>
              The batch on sale is the first thing on the results page. Every
              published report sits in one list, newest first, with the signed
              PDF beside it.
            </p>
            <Image
              src="/projects/new-fast-tea/quality.jpg"
              alt="Results page: The tea on sale now is Batch No. 14, tested and clear"
              width={1800}
              height={1125}
              sizes="(max-width: 820px) 125vw, 74vw"
            />
          </div>
        </section>

        <section className={css.who}>
          <Reveal>
            <h2 className="display huge">One answer, three readers.</h2>
          </Reveal>
          <p>
            Worried customers ask Google or an AI assistant before they reach
            your website. So the site gives all three the same facts. The page
            and the version Google reads come from a single source, so they
            can&rsquo;t drift apart.
          </p>
          <Readers />
        </section>

        <section className={css.when}>
          <h2 className="display huge">Five months.</h2>
          <ol>
            {dates.map((d) => (
              <li
                key={d.day}
                style={{ "--day": d.day } as React.CSSProperties}
                className={d.day === 134 ? css.gap : undefined}
              >
                <b>
                  {d.date} <small>{d.month}</small>
                </b>
                <span>{d.what}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className={css.end}>
          <Reveal>
            <h2 className="display huge">
              People who wanted refunds came to trust it again.
            </h2>
          </Reveal>
          <div>
            {teaFigures.proof}
            <p>
              That&rsquo;s what the client told me. Customers who had asked for
              their money back could check the tea for themselves.
            </p>
          </div>
        </section>

        <NextPoster after={project.slug} />
      </main>
      <Footer />
    </>
  );
}
