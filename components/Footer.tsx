import DelhiTime from "./DelhiTime";

export default function Footer() {
  return (
    <footer className="bg-ink text-white gutter py-6 text-base flex flex-wrap justify-between gap-x-10 gap-y-1">
      <p>Abdul Manan Malik</p>
      <DelhiTime />
      <p>Built with Next.js, TypeScript and WebGL</p>
    </footer>
  );
}
