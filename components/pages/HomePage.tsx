import Speak from "@/components/language/Speak";
import Atlas from "@/components/atlas/Atlas";
import Nav from "@/components/Nav";
import Statement from "@/components/Statement";
import Work from "@/components/Work";
import Skills from "@/components/skills/Skills";
import Experience from "@/components/Experience";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/footer/Footer";
import type { Lang } from "@/lib/i18n/languages";
import { messagesFor } from "@/lib/i18n/server";

export default function HomePage({ lang }: { lang: Lang }) {
  return (
    <Speak
      lang={lang}
      messages={messagesFor(lang, ["shell", "common", "home", "states"])}
    >
      <Nav />
      <main>
        <Atlas />
        <Statement lang={lang} />
        <Work />
        <Skills lang={lang} />
        <Experience lang={lang} />
        <About lang={lang} />
        <Contact lang={lang} />
      </main>
      <Footer />
    </Speak>
  );
}
