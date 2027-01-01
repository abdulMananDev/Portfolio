import Links from "@/components/tea/Links";
import { moves } from "@/components/tea/moves";
import Readers from "@/components/tea/Readers";
import Results from "@/components/tea/Results";
import Xray from "@/components/tea/Xray";
import css from "@/components/tea/tea.module.css";
import Footer from "@/components/footer/Footer";
import Nav from "@/components/Nav";
import NextPoster from "@/components/NextPoster";
import Poster from "@/components/Poster";
import Reveal from "@/components/Reveal";
import { teaFigures } from "@/components/work/figures";
import { getProject } from "@/lib/projects";
import { workMetadata } from "@/lib/site";
import Speak from "@/components/language/Speak";
import type { Lang } from "@/lib/i18n/languages";
import { getWords, messagesFor } from "@/lib/i18n/server";
import { msg } from "@/lib/i18n/words";

const project = getProject("new-fast-tea")!;
const summary = msg(
  "One batch was banned and the whole brand got the blame. I built the site so Google and AI can tell the two apart.",
);

export function teaMetadata(lang: Lang) {
  const words = getWords(lang);
  return workMetadata(words, project.slug, project.title, words.t(summary));
}

export default function TeaPage({ lang }: { lang: Lang }) {
  const words = getWords(lang);
  const { t } = words;
  const drawings = teaFigures(words);
  return (
    <Speak lang={lang} messages={messagesFor(lang, ["shell", "common", "tea"])}>
      <Nav />
      <main className={`work ${css.page}`}>
        <Poster project={project} as="h1" summary={t(summary)} />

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
            <h2 className="display title">{t("“Is New Fast Tea banned?”")}</h2>
          </Reveal>
          <div className={css.drawn}>
            {drawings.doubt}
            <div>
              <p className={css.lead}>
                {t("No. One batch was. This was the search that mattered.")}
              </p>
              <p>
                {t(
                  "An advisory named Batch No. 10. The doubt spread to every other packet, and customers asked for their money back. People ask Google or an AI before they visit a website, so the facts had to be ready there first. I built the whole UI, the SEO, and what AI tools read.",
                )}
              </p>
            </div>
          </div>
        </section>

        <section className={css.scan}>
          <div className={css.intro}>
            <Reveal>
              <h2 className="display title">{t("Every page is two pages.")}</h2>
            </Reveal>
            <p>
              {t(
                "One is for people. The other is for search engines. Drag across this article to see both.",
              )}
            </p>
          </div>
          <Xray />
        </section>

        <section className={css.moves}>
          <div className={css.intro}>
            <Reveal>
              <h2 className="display title">
                {t("{n} SEO moves.", { n: moves.length })}
              </h2>
            </Reveal>
            <p>
              {t(
                "Everything I did to help the right answer get found. Pick a result to see the code behind it, shortened from the real site.",
              )}
            </p>
          </div>
          <Results />
        </section>

        <section className={css.joined}>
          <div className={css.intro}>
            <Reveal>
              <h2 className="display title">{t("One brand, joined up.")}</h2>
            </Reveal>
            <p>
              {t(
                "Facts are easier to trust when they agree. So every part of the site’s data points to the next.",
              )}
            </p>
          </div>
          <Links />
        </section>

        <section className={css.who}>
          <div className={css.intro}>
            <Reveal>
              <h2 className="display title">
                {t("One answer, three readers.")}
              </h2>
            </Reveal>
            <p>
              {t(
                "A person, Google and an AI assistant all get the same facts. They come from one source, so they can’t drift apart.",
              )}
            </p>
          </div>
          <Readers />
        </section>

        <section className={css.end}>
          <Reveal>
            <h2 className="display title">
              {t("People who wanted refunds came to trust it again.")}
            </h2>
          </Reveal>
          <div className={css.drawn}>
            {drawings.proof}
            <p>
              {t(
                "That’s what the client told me. Customers who had asked for their money back could check the facts for themselves.",
              )}
            </p>
          </div>
        </section>

        <NextPoster lang={lang} after={project.slug} />
      </main>
      <Footer />
    </Speak>
  );
}
