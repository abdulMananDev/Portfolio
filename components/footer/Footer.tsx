import BuiltWith from "./BuiltWith";
import DelhiNow from "./DelhiNow";

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <DelhiNow />
      <div className="gutter pt-10 pb-8 md:pt-14">
        <BuiltWith />
        <div className="mt-10 md:mt-14 flex flex-wrap items-center justify-between gap-x-10 text-base">
          <p className="font-extrabold">Abdul Manan Malik</p>
          <a href="#top" className="link py-2">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
