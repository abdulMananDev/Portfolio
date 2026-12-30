import type { CSSProperties } from "react";
import css from "./card/card.module.css";
import Cards from "./card/Cards";
import Sea from "./card/Sea";

const yellow = { "--btn": "#ffc72e", "--on-btn": "#0e0e12" } as CSSProperties;
const white = { "--btn": "#ffffff", "--on-btn": "#0e0e12" } as CSSProperties;

export default function Contact() {
  return (
    <section id="contact" className={`${css.contact} pt-28 md:pt-40`}>
      <Sea />
      <h2 className="gutter display text-[clamp(60px,17.4vw,360px)]">
        Let&rsquo;s talk
      </h2>
      <div className={`gutter ${css.table}`}>
        <Cards />
        <div className={css.side}>
          <p className="max-w-[30ch]">
            I&apos;m available now for senior front-end roles at remote-first,
            global companies. I reply within 24 hours.
          </p>
          <div className={css.actions}>
            <a href="/abdul-manan-malik.vcf" className="btn" style={yellow}>
              Save my contact
            </a>
            <a
              href="/resume/Abdul_Manan_Malik_Resume.pdf"
              download
              className="btn"
              style={white}
            >
              Download my resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
