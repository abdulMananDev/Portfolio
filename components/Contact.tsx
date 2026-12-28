import { Mail, Phone } from "lucide-react";
import KineticText from "./KineticText";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import { SOCIAL_LINKS } from "@/lib/site";

const button =
  "inline-flex items-center gap-2.5 h-14 px-6 rounded-full border border-white/60 text-lg font-semibold hover:bg-white hover:text-cobalt transition-colors";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-cobalt text-white gutter pt-28 md:pt-44 pb-24"
    >
      <h2 className="display text-[clamp(56px,15.5vw,300px)]">
        <KineticText lines={["Let’s talk"]} />
      </h2>
      <div className="mt-16 md:mt-24 grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-20">
        <p className="text-xl md:text-2xl leading-snug max-w-[34ch]">
          I&apos;m available now for senior frontend roles at remote-first,
          global companies. I reply within 24 hours.
        </p>
        <div className="flex flex-wrap gap-3 content-start">
          <a
            href="mailto:malikmanan97@gmail.com"
            className="inline-flex items-center gap-2.5 h-14 px-6 rounded-full bg-white text-ink text-lg font-semibold hover:bg-ink hover:text-white transition-colors"
          >
            <Mail size={18} /> malikmanan97@gmail.com
          </a>
          <a href="tel:+919596460305" className={button}>
            <Phone size={18} /> +91 9596460305
          </a>
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={button}
          >
            <LinkedInIcon size={18} /> LinkedIn
          </a>
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className={button}
          >
            <GitHubIcon size={18} /> GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
