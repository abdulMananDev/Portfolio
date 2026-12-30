import Reveal from "../Reveal";
import TakeAway from "./TakeAway";
import css from "./skills.module.css";

export default function Skills() {
  return (
    <TakeAway
      heading={
        <Reveal>
          <h2 className={`display ${css.heading}`}>
            <span className="block">What I work with. </span>
            <span
              data-needs-script
              className={`strip whitespace-nowrap mt-[0.12em] ml-[0.045em] ${css.strip}`}
            >
              <span>Take one away.</span>
            </span>
          </h2>
        </Reveal>
      }
    />
  );
}
