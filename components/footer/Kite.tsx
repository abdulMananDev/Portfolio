export default function Kite({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 200" className={className} aria-hidden>
      <path d="M60 4L108 60L60 128L12 60Z" fill="#c8102e" />
      <path d="M60 4L108 60H12Z" fill="#ffc72e" />
      <path
        d="M60 128L78 160L66 176L92 200"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      />
    </svg>
  );
}
