import DelhiNow from "./DelhiNow";

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <DelhiNow />
      <div className="gutter py-6 text-base flex flex-wrap items-center justify-between gap-x-10 gap-y-1">
        <p className="font-extrabold">Abdul Manan Malik</p>
        <p>Built with Next.js, TypeScript and WebGL</p>
        <a href="#top" className="link py-2">
          Back to top
        </a>
      </div>
    </footer>
  );
}
