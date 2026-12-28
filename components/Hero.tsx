import { ArrowDown, Download } from "lucide-react";
import KineticText from "./KineticText";
import PointField from "./PointField";

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] bg-cobalt text-white overflow-clip flex flex-col justify-end">
      <PointField />
      <div className="relative gutter pb-8 md:pb-10 pt-40 pointer-events-none">
        <p className="text-xl md:text-2xl font-medium leading-snug max-w-[24ch] mb-6 md:mb-8">
          Senior front-end developer. I&nbsp;make heavy data feel light.
        </p>
        <h1 className="display text-[clamp(30px,11.9vw,232px)]">
          <KineticText lines={["Abdul Manan", "Malik"]} />
        </h1>
        <div className="mt-8 flex flex-wrap items-center gap-3 pointer-events-auto w-fit">
          <a
            href="#work"
            className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-white text-ink font-semibold hover:bg-ink hover:text-white transition-colors"
          >
            See the work <ArrowDown size={16} />
          </a>
          <a
            href="/resume/Abdul_Manan_Malik_Resume.pdf"
            download
            className="inline-flex items-center gap-2 h-12 px-6 rounded-full border border-white/60 bg-cobalt font-semibold hover:bg-white hover:text-cobalt transition-colors"
          >
            Resume <Download size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
