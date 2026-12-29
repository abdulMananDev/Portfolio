import Rows from "./Rows";

/** What I do, shown at the scale I do it. */
export default function Statement() {
  return (
    <section className="heat pt-24 md:pt-32 overflow-clip min-h-[100svh] flex flex-col justify-between">
      <div className="gutter">
        <h2 className="display text-[clamp(44px,8.6vw,180px)]">
          Real data slows most dashboards down.
        </h2>
        <p className="mt-10 md:mt-14 md:ml-[33vw] max-w-[30em] text-[clamp(20px,1.9vw,32px)] font-semibold leading-[1.28] tracking-[-0.01em]">
          I take interfaces with hundreds of thousands of rows, live feeds and
          demanding users, and make them quick to load, clear to read and usable
          by everyone.
        </p>
      </div>
      <Rows />
    </section>
  );
}
