import Rows from "./Rows";

const promises = [
  {
    claim: "Quick to load.",
    proof: "One sales map went from 60 seconds to 10.",
  },
  { claim: "Clear to read.", proof: "34 provinces, one government dashboard." },
  { claim: "Usable by everyone.", proof: "Built to WCAG 2.1 AA." },
];

/** What I do, shown at the scale I do it. */
export default function Statement() {
  return (
    <section className="heat pt-24 md:pt-32 overflow-clip min-h-[100svh] flex flex-col justify-between">
      <div className="gutter">
        <h2 className="display text-[clamp(42px,8.4vw,176px)]">
          Real data slows dashboards down.{" "}
          <span className="strip mt-[0.1em] ml-[0.12em]">Not mine.</span>
        </h2>
        <ul className="mt-14 md:mt-[7vw] grid md:grid-cols-3 gap-x-[3vw] gap-y-8">
          {promises.map((p) => (
            <li key={p.claim}>
              <p className="display ml-0! tracking-[-0.045em]! leading-[0.95]! text-[clamp(32px,3.5vw,72px)]">
                {p.claim}
              </p>
              <p className="mt-3 max-w-[26ch]">{p.proof}</p>
            </li>
          ))}
        </ul>
      </div>
      <Rows />
    </section>
  );
}
