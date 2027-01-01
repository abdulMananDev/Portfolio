import BuiltWith from "./BuiltWith";
import DelhiNow from "./DelhiNow";
import ToTop from "./ToTop";

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <DelhiNow />
      <div className="gutter pt-10 pb-8 md:pt-14">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-14">
          <BuiltWith />
          <ToTop />
        </div>
        <p className="mt-10 md:mt-14 text-base font-extrabold">
          Abdul Manan Malik
        </p>
      </div>
    </footer>
  );
}
