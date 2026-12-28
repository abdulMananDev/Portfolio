import DelhiTime from "./DelhiTime";

export default function Footer() {
  return (
    <footer className="bg-cobalt text-white gutter pb-8">
      <div className="border-t border-white/40 pt-6 flex flex-wrap justify-between gap-x-10 gap-y-2">
        <p>Abdul Manan Malik</p>
        <DelhiTime />
        <p>Built with Next.js, TypeScript and WebGL</p>
      </div>
    </footer>
  );
}
