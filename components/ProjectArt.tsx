import Image from "next/image";

/** One picture per project: a real screenshot where there is one, otherwise a drawing of what the product does. */
export default function ProjectArt({ slug }: { slug: string }) {
  if (slug === "territory-intelligence") {
    return (
      <div className="relative w-full aspect-[1303/726] rounded-2xl overflow-hidden shadow-[0_40px_80px_-24px_rgba(14,14,18,0.45)]">
        <Image
          src="/projects/territory-intelligence/screen-2.jpg"
          alt="Thematic map of the United States with account pins coloured by type"
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 55vw"
        />
      </div>
    );
  }
  const Drawing = drawings[slug];
  return Drawing ? (
    <svg
      viewBox="0 0 640 480"
      aria-hidden="true"
      className="w-full h-auto max-h-full"
    >
      <Drawing />
    </svg>
  ) : null;
}

const drawings: Record<string, () => React.ReactNode> = {
  // A chat where one drafted line is struck out and replaced
  sayline: () => (
    <>
      <rect x="250" y="20" width="370" height="96" rx="48" fill="#1f35ff" />
      <rect x="292" y="50" width="230" height="12" rx="6" fill="#fff" />
      <rect x="292" y="74" width="150" height="12" rx="6" fill="#fff" />
      <rect x="20" y="144" width="430" height="120" rx="48" fill="#2b2b35" />
      <rect x="66" y="180" width="300" height="12" rx="6" fill="#75758a" />
      <rect x="66" y="208" width="220" height="12" rx="6" fill="#75758a" />
      <path
        d="M50 226 C150 190 300 216 392 172"
        stroke="#ff5a3c"
        strokeWidth="12"
        strokeLinecap="round"
        fill="none"
      />
      <rect x="20" y="292" width="510" height="160" rx="56" fill="#fff" />
      <rect x="66" y="334" width="330" height="14" rx="7" fill="#0e0e12" />
      <rect x="66" y="364" width="280" height="14" rx="7" fill="#0e0e12" />
      <rect x="66" y="394" width="190" height="14" rx="7" fill="#0e0e12" />
      <circle cx="530" cy="430" r="46" fill="#1f35ff" />
      <path
        d="M508 431 l15 15 l29 -31"
        stroke="#fff"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </>
  ),
  // Many leads narrowing to the few worth calling
  leadvector: () => (
    <>
      {Array.from({ length: 9 }, (_, c) =>
        Array.from({ length: 7 }, (_, r) => {
          const hot = (c * 5 + r * 3) % 11 === 0;
          return (
            <circle
              key={`${c}-${r}`}
              cx={48 + c * 68}
              cy={42 + r * 66}
              r={hot ? 31 : 8 + ((c * 7 + r * 5) % 4) * 3}
              fill={hot ? "#1f35ff" : "#0e0e12"}
            />
          );
        }),
      )}
    </>
  ),
  // One bar per province, 34 in all
  "indonesia-dashboard": () => (
    <>
      {Array.from({ length: 34 }, (_, i) => {
        const angle = (i / 34) * Math.PI * 2 - Math.PI / 2;
        const len = 62 + 52 * (1 + Math.sin(i * 1.9) * Math.cos(i * 0.7));
        const at = (r: number) =>
          `${(320 + Math.cos(angle) * r).toFixed(1)} ${(240 + Math.sin(angle) * r).toFixed(1)}`;
        return (
          <path
            key={i}
            d={`M${at(74)} L${at(74 + len)}`}
            stroke={i % 2 ? "#ffb3bd" : "#fff"}
            strokeWidth="13"
            strokeLinecap="round"
          />
        );
      })}
      <text
        x="320"
        y="264"
        textAnchor="middle"
        fill="#fff"
        fontSize="72"
        fontWeight="800"
      >
        34
      </text>
    </>
  ),
  // Two people on a call
  upliftarray: () => (
    <>
      <clipPath id="call-a">
        <rect x="20" y="30" width="350" height="390" rx="44" />
      </clipPath>
      <clipPath id="call-b">
        <rect x="330" y="190" width="290" height="260" rx="44" />
      </clipPath>
      <g clipPath="url(#call-a)">
        <rect x="20" y="30" width="350" height="390" fill="#c8102e" />
        <path
          d="M50 440 C50 320 110 288 180 288 C250 288 310 320 310 440Z"
          fill="#0e0e12"
        />
        <circle cx="180" cy="196" r="74" fill="#ffd9b8" />
        <path
          d="M104 200 C96 110 150 96 190 100 C246 102 266 150 254 200 C240 160 214 150 180 152 C146 150 116 160 104 200Z"
          fill="#0e0e12"
        />
      </g>
      <rect x="318" y="178" width="314" height="284" rx="56" fill="#f7b6cf" />
      <g clipPath="url(#call-b)">
        <rect x="330" y="190" width="290" height="260" fill="#1f35ff" />
        <path
          d="M376 470 C376 390 420 366 475 366 C530 366 574 390 574 470Z"
          fill="#ffc72e"
        />
        <path
          d="M414 380 C396 250 440 226 476 226 C516 226 552 250 536 380Z"
          fill="#0e0e12"
        />
        <circle cx="475" cy="304" r="50" fill="#b9734a" />
      </g>
    </>
  ),
};
