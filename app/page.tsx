import Atlas from "@/components/atlas/Atlas";
import Nav from "@/components/Nav";
import Statement from "@/components/Statement";
import Work from "@/components/Work";
import Skills from "@/components/skills/Skills";
import Experience from "@/components/Experience";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/footer/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Atlas />
        <Statement />
        <Work />
        <Skills />
        <Experience />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
