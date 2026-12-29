import { SOCIAL_LINKS } from "@/lib/site";

const rows = [
  { label: "malikmanan97@gmail.com", href: "mailto:malikmanan97@gmail.com" },
  { label: "+91 9596460305", href: "tel:+919596460305" },
  { label: "LinkedIn", href: SOCIAL_LINKS.linkedin },
  { label: "GitHub", href: SOCIAL_LINKS.github },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-(--contact) text-white pt-28 md:pt-40">
      <h2 className="gutter display text-[clamp(60px,17.4vw,360px)]">
        Let&rsquo;s talk
      </h2>
      <div className="gutter mt-12 md:mt-24 pb-16 md:pb-28 grid lg:grid-cols-[33vw_minmax(0,1fr)] gap-10 lg:gap-0">
        <div className="lg:pr-10">
          <p className="max-w-[30ch]">
            I&apos;m available now for senior front-end roles at remote-first,
            global companies. I reply within 24 hours.
          </p>
          <a
            href="/resume/Abdul_Manan_Malik_Resume.pdf"
            download
            className="btn mt-7"
            style={
              {
                "--btn": "#ffc72e",
                "--on-btn": "#0e0e12",
              } as React.CSSProperties
            }
          >
            Download my resume
          </a>
        </div>
        <ul className="grid gap-1">
          {rows.map((r) => (
            <li key={r.href}>
              <a
                href={r.href}
                {...(r.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="link inline-block py-1.5 text-[clamp(22px,3.6vw,64px)] font-extrabold tracking-[-0.03em] leading-tight break-all"
              >
                {r.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
