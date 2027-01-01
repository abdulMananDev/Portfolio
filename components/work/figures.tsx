import type { ReactNode } from "react";
import Image from "next/image";
import { fitText } from "@/lib/i18n/fit";
import type { Words } from "@/lib/i18n/words";
import Race from "@/components/jobs/Race";
import Access from "./Access";
import Figure from "./Figure";
import LongList from "./LongList";
import Scores from "./Scores";

/**
 * The drawings inside each case study. Three colours only, all from the section
 * they sit in: its text, its ground and its highlight, so night comes for free.
 */
const P = "currentColor";
const B = "var(--bg)";
const H = "var(--btn)";
const OH = "var(--on-btn)";

const wait = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;
const many = (n: number, f: (i: number) => ReactNode) =>
  Array.from({ length: n }, (_, i) => f(i));

function T({
  x,
  y,
  size = 28,
  fill = P,
  mid,
  fit,
  children,
}: {
  x: number;
  y: number;
  size?: number;
  fill?: string;
  mid?: boolean;
  /** The room there is. Translations can be longer, so their letters shrink */
  fit?: number;
  children: ReactNode;
}) {
  if (fit && typeof children === "string") size = fitText(children, size, fit);
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fill={fill}
      letterSpacing={-size * 0.035}
      textAnchor={mid ? "middle" : undefined}
    >
      {children}
    </text>
  );
}
function Line({ d, at = 0, to = P }: { d: string; at?: number; to?: string }) {
  return (
    <path
      className="ink"
      pathLength={1}
      style={wait(at)}
      d={d}
      stroke={to}
      strokeWidth={12}
      fill="none"
    />
  );
}
/** A head and shoulders, standing on y */
function Person({ x, y, fill }: { x: number; y: number; fill: string }) {
  return (
    <path
      d={`M${x - 60} ${y}V${y - 30}A60 60 0 0 1 ${x + 60} ${y - 30}V${y}ZM${x - 36} ${y - 134}a36 36 0 1 0 72 0a36 36 0 1 0 -72 0Z`}
      fill={fill}
    />
  );
}
/** A browser window with its address */
function Win({
  x,
  y,
  w,
  h,
  url,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  url?: string;
}) {
  return (
    <>
      <rect x={x} y={y} width={w} height={h} fill={P} />
      <rect x={x + 10} y={y + 50} width={w - 20} height={h - 60} fill={B} />
      {url && (
        <T x={x + 16} y={y + 35} size={27} fill={B}>
          {url}
        </T>
      )}
    </>
  );
}
function Shot({ slug, alt }: { slug: string; alt: string }) {
  return (
    <Image
      src={`/projects/${slug}/home.jpg`}
      alt={alt}
      width={1800}
      height={1125}
      sizes="(max-width: 768px) 100vw, 60vw"
      className="w-full h-auto"
    />
  );
}

/* Indonesia, cut from paper. Longitude and latitude, west to east */
const isles = [
  "95.3,5.6 97.5,5.2 100.4,2.5 103.5,-0.5 106,-3 105.8,-5.8 104.5,-5.9 102.2,-4 100.3,-1 98.7,1.7",
  "105.2,-6.8 106.2,-6 108.5,-6.7 111,-6.4 112.7,-6.9 114.4,-7.8 114.3,-8.7 110,-8.1 106.4,-7.4",
  "109,1.5 110,1.3 112,1.4 114.5,1.5 115.8,4.2 117.7,4 117.8,1 119,0.9 116.5,-1.5 116,-4 114.5,-4 111.5,-3.4 110,-2.9 109.1,-0.3",
  "119.8,0.8 121,1.2 123.5,0.9 125.1,1.6 124.5,0.4 120.4,0.5 120.2,-0.9 121.5,-0.9 123.3,-0.9 121.6,-1.9 122.9,-4.3 121.5,-4.6 120.9,-2.8 120.3,-5.5 119.5,-5.4 118.9,-2.8",
  "114.9,-8.2 119,-8.3 123,-8.3 122.8,-8.9 119,-8.9 115.2,-8.8",
  "123.5,-10.3 125,-9 125.1,-9.5 124,-10.4",
  "127.5,2 128.6,1.5 128.2,-0.8 127.6,0.5",
  "128,-3.2 130.8,-3.1 130.5,-3.7 128.2,-3.5",
  "131,-0.8 134,-0.8 135,-3.3 137.8,-1.5 141,-2.6 141,-9.1 138.8,-8.3 138,-5.6 133.5,-4 132,-2.8 133.5,-2.4",
].map(
  (s) =>
    "M" +
    s
      .split(" ")
      .map((p) => {
        const [lon, lat] = p.split(",").map(Number);
        return `${((lon - 95) * 13.9).toFixed(1)} ${((6 - lat) * 15).toFixed(1)}`;
      })
      .join("L") +
    "Z",
);

const scatter = (() => {
  let s = 11;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: 620 }, () => [
    Math.round(24 + r() * 592),
    Math.round(66 + r() * 390),
  ]);
})();

export type Figures = {
  overview: ReactNode;
  problem: ReactNode;
  /** One for each block in lib/case-studies.ts, in the same order */
  built: ReactNode[];
  outcome: ReactNode;
};

export const figures: Record<string, (words: Words) => Figures> = {
  sayline: ({ t }) => ({
    overview: (
      <Figure
        box="0 0 640 540"
        alt={t("A brand's pages go into Sayline, and answers come out in a chat widget on the brand's own site.")}
      >
        {many(3, (i) => (
          <g key={i}>
            <rect
              x={i * 20}
              y={i * 20}
              width="150"
              height="150"
              fill={P}
              stroke={B}
              strokeWidth="5"
            />
          </g>
        ))}
        {many(4, (i) => (
          <rect
            key={i}
            x="60"
            y={64 + i * 30}
            width={i === 3 ? 60 : 110}
            height="12"
            fill={B}
          />
        ))}
        <Line d="M190 115H300" />
        <rect x="290" y="40" width="350" height="150" fill={H} />
        <T x={465} y={136} size={66} fill={OH} mid>
          Sayline
        </T>
        <Line d="M465 190V262" at={0.4} />
        <Win x={0} y={250} w={640} h={290} url="yourbrand.com" />
        <rect x="36" y="330" width="170" height="26" fill={P} opacity=".3" />
        <rect x="36" y="372" width="120" height="26" fill={P} opacity=".3" />
        <rect x="36" y="414" width="145" height="26" fill={P} opacity=".3" />
        <g className="pop" style={wait(0.7)}>
          <path d="M290 322H606V376H290Z" fill={P} />
          <T x={308} y={359} fill={B} fit={280}>
            {t("Can I return this?")}
          </T>
        </g>
        <g className="pop" style={wait(1.1)}>
          <path d="M240 394H606V482H282L240 512Z" fill={H} />
          <T x={260} y={431} fill={OH} fit={330}>
            {t("Yes. Returns are free")}
          </T>
          <T x={260} y={466} fill={OH} fit={330}>
            {t("for 30 days.")}
          </T>
        </g>
      </Figure>
    ),
    problem: (
      <Figure
        box="0 0 640 480"
        alt={t("A page of neat script, with one line wandering off the page to promise 90% off.")}
      >
        <rect width="400" height="480" fill={P} />
        {many(9, (i) =>
          i === 5 ? null : (
            <rect
              key={i}
              x="36"
              y={44 + i * 46}
              width={[328, 300, 328, 250, 328, 0, 310, 328, 180][i]}
              height="14"
              fill={B}
            />
          ),
        )}
        <Line
          to={H}
          d="M36 281H230C330 281 350 200 410 220S470 360 400 350C340 350 350 210 440 190S532 160 532 96"
        />
        <g className="pop" style={wait(0.8)}>
          <rect x="424" y="36" width="216" height="64" fill={H} />
          <T x={532} y={80} size={34} fill={OH} mid fit={196}>
            {t("“90% off!”")}
          </T>
        </g>
      </Figure>
    ),
    built: [
      <Access
        key="a"
        label={t("Ask as")}
        people={[..."ABC"].map((letter) => t("Brand {letter}", { letter }))}
        rows={[
          { text: t("Brand A’s returns policy"), who: 0 },
          { text: t("Brand B’s price list"), who: 1 },
          { text: t("Brand A’s product pages"), who: 0 },
          { text: t("Brand C’s approved claims"), who: 2 },
        ]}
        note={t("Same query, different brand. The database decides what comes back.")}
      />,
      <Figure
        key="b"
        box="0 0 640 420"
        alt={t("Three brands' daily use as bars. The busiest one stops at the cap.")}
      >
        {[190, 120, 290].map((h, i) => (
          <g key={i}>
            <rect
              className="rise"
              style={wait(i * 0.12)}
              x={i * 220}
              y={370 - h}
              width="200"
              height={h}
              fill={i === 2 ? H : P}
            />
            <T x={i * 220} y={410} fit={200}>
              {t("Brand {letter}", { letter: "ABC"[i] })}
            </T>
          </g>
        ))}
        <rect
          x="443"
          y="3"
          width="194"
          height="74"
          fill="none"
          stroke={P}
          strokeWidth="6"
          strokeDasharray="14 10"
        />
        <T x={540} y={50} mid fit={176}>
            {t("Blocked")}
          </T>
        <rect y="74" width="640" height="10" fill={P} />
        <T x={0} y={58} size={34} fit={420}>
            {t("Daily cap")}
          </T>
      </Figure>,
      <Figure
        key="c"
        box="0 0 640 420"
        alt={t("Tidy pages go through Cheerio and messy pages through Gemini. Both come out as clean knowledge.")}
      >
        <rect width="150" height="150" fill={P} />
        {many(4, (i) => (
          <rect
            key={i}
            x="20"
            y={24 + i * 30}
            width="110"
            height="12"
            fill={B}
          />
        ))}
        <rect y="190" width="150" height="150" fill={P} />
        {[
          [20, 214, 70, 14],
          [70, 236, 62, -18],
          [16, 262, 90, 9],
          [50, 292, 80, -10],
          [24, 312, 44, 22],
        ].map(([x, y, w, a]) => (
          <rect
            key={y}
            x={x}
            y={y}
            width={w}
            height="12"
            fill={B}
            transform={`rotate(${a} ${x + w / 2} ${y})`}
          />
        ))}
        <Line d="M150 75H460V190" />
        <Line d="M150 265H460V190" at={0.15} />
        <rect x="190" y="44" width="170" height="62" fill={P} />
        <T x={275} y={85} fill={B} mid>
          Cheerio
        </T>
        <rect x="190" y="234" width="170" height="62" fill={P} />
        <T x={275} y={275} fill={B} mid>
          Gemini
        </T>
        <g className="pop" style={wait(0.6)}>
          <rect x="400" y="90" width="240" height="160" fill={H} />
          <T x={520} y={164} size={33} fill={OH} mid fit={220}>
            {t("Clean")}
          </T>
          <T x={520} y={200} size={33} fill={OH} mid fit={220}>
            {t("knowledge")}
          </T>
        </g>
        <T x={0} y={395} fit={640}>
            {t("Tidy or messy, it reads both.")}
          </T>
      </Figure>,
    ],
    outcome: (
      <Shot
        slug="sayline"
        alt={t("Sayline's homepage: Your brand's claims, cleared before they ship")}
      />
    ),
  }),

  "territory-intelligence": ({ t }) => ({
    overview: (
      <Figure
        box="0 0 640 500"
        alt={t("Excel files, APIs and CRM exports flow into one screen of maps, charts and dashboards.")}
      >
        {["Excel", "API", "CRM"].map((name, i) => (
          <g key={name}>
            <rect x={i * 220} width="200" height="76" fill={P} />
            <T x={i * 220 + 100} y={50} size={36} fill={B} mid>
              {name}
            </T>
            <Line
              d={`M${i * 220 + 100} 76V${i === 1 ? 170 : 122}${i === 1 ? "" : "H320V170"}`}
              at={i * 0.1}
            />
          </g>
        ))}
        <rect y="160" width="640" height="340" fill={P} />
        {many(28, (i) => (
          <rect
            key={i}
            className="pop"
            style={wait(0.4 + (i % 7) * 0.05)}
            x={20 + (i % 7) * 50}
            y={180 + Math.floor(i / 7) * 76}
            width="46"
            height="72"
            fill={[9, 10, 16, 17, 18, 24].includes(i) ? H : B}
            opacity={[9, 10, 16, 17, 18, 24].includes(i) ? 1 : 0.3 + ((i * 5) % 6) / 10}
          />
        ))}
        {[90, 140, 60, 118].map((h, i) => (
          <rect
            key={i}
            className="rise"
            style={wait(0.6 + i * 0.07)}
            x={396 + i * 57}
            y={322 - h}
            width="51"
            height={h}
            fill={i === 1 ? H : B}
          />
        ))}
        <Line to={B} at={0.8} d="M396 460L450 400L510 430L618 346" />
      </Figure>
    ),
    problem: (
      <Figure
        box="0 0 640 480"
        alt={t("A browser window buried in map markers, with a message saying the page isn't responding.")}
      >
        <Win x={0} y={0} w={640} h={480} />
        {scatter.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="11" fill={P} stroke={B} strokeWidth="3" />
        ))}
        <g className="pop" style={wait(0.3)}>
          <rect
            x="100"
            y="170"
            width="440"
            height="170"
            fill={H}
            stroke={B}
            strokeWidth="8"
          />
          <T x={320} y={244} size={36} fill={OH} mid fit={410}>
            {t("Page not responding")}
          </T>
          <T x={320} y={298} size={36} fill={OH} mid fit={410}>
            {t("60 seconds…")}
          </T>
        </g>
      </Figure>
    ),
    built: [
      <Figure
        key="a"
        box="0 0 640 400"
        alt={t("Before, heavy maths blocked the main thread. After, it runs in a worker and the page stays free.")}
      >
        <T x={0} y={28} fit={640}>
            {t("Before")}
          </T>
        <rect y="46" width="640" height="84" fill={P} opacity=".16" />
        <rect
          className="grow"
          y="46"
          width="560"
          height="84"
          fill={P}
        />
        <T x={20} y={99} fill={B} fit={520}>
            {t("Page frozen")}
          </T>
        <T x={0} y={190} fit={640}>
            {t("After")}
          </T>
        <rect y="208" width="640" height="84" fill={P} opacity=".16" />
        {many(9, (i) => (
          <rect
            key={i}
            className="pop"
            style={wait(0.3 + i * 0.06)}
            x={i * 72}
            y="208"
            width="26"
            height="84"
            fill={P}
          />
        ))}
        <rect y="300" width="640" height="84" fill={P} opacity=".16" />
        <rect
          className="grow"
          style={wait(0.3)}
          y="300"
          width="470"
          height="84"
          fill={H}
        />
        <T x={20} y={353} fill={OH} fit={440}>
            {t("Web Worker does the maths")}
          </T>
      </Figure>,
      <Figure
        key="b"
        box="0 0 640 400"
        alt={t("Three products, Optimize, Visualize and Route, standing on one codebase.")}
      >
        {[t("Optimize"), t("Visualize"), t("Route")].map((name, i) => (
          <g key={name}>
            <rect x={i * 220} y="44" width="200" height="220" fill={P} />
            <T x={i * 220} y={28} fit={205}>
              {name}
            </T>
          </g>
        ))}
        <path
          d="M20 64H104L84 144L20 124ZM116 64H180V136L96 144ZM20 136L84 156L96 244H20ZM96 156L180 148V244H108Z"
          fill={B}
        />
        <path d="M96 156L180 148V244H108Z" fill={H} />
        {[70, 130, 100, 170].map((h, i) => (
          <rect
            key={i}
            className="rise"
            style={wait(i * 0.08)}
            x={240 + i * 41}
            y={244 - h}
            width="36"
            height={h}
            fill={i === 3 ? H : B}
          />
        ))}
        {many(3, (i) => (
          <rect
            key={i}
            x={i === 1 ? 472 : 460}
            y={64 + i * 62}
            width="160"
            height="54"
            fill={i === 1 ? H : B}
          />
        ))}
        <rect y="276" width="640" height="104" fill={H} />
        <T x={320} y={344} size={48} fill={OH} mid fit={600}>
            {t("One codebase")}
          </T>
      </Figure>,
      <Figure
        key="c"
        box="0 0 640 420"
        alt={t("A scoreboard of four reports. One is still loading in its own frame while the others already work.")}
      >
        <rect width="640" height="420" fill={P} />
        {many(4, (i) => (
          <rect
            key={i}
            x={14 + (i % 2) * 310}
            y={14 + Math.floor(i / 2) * 200}
            width="302"
            height="192"
            fill={i === 3 ? H : B}
          />
        ))}
        {[60, 120, 90, 150].map((h, i) => (
          <rect
            key={i}
            className="rise"
            style={wait(i * 0.07)}
            x={38 + i * 65}
            y={186 - h}
            width="57"
            height={h}
            fill={P}
          />
        ))}
        <Line d="M344 160L410 90L480 130L606 44" at={0.2} />
        {many(4, (i) => (
          <rect
            key={i}
            className="grow"
            style={wait(0.3 + i * 0.07)}
            x="38"
            y={238 + i * 40}
            width={[250, 190, 220, 120][i]}
            height="26"
            fill={P}
          />
        ))}
        <T x={475} y={304} size={34} fill={OH} mid fit={280}>
            {t("Still loading,")}
          </T>
        <T x={475} y={344} size={34} fill={OH} mid fit={280}>
            {t("alone")}
          </T>
      </Figure>,
    ],
    outcome: <Race />,
  }),

  leadvector: ({ t }) => ({
    overview: (
      <Figure
        box="0 0 640 500"
        alt={t("Two browser windows: the marketing site at leadvector.ai and the app at app.leadvector.ai.")}
      >
        <Win x={0} y={0} w={460} h={300} url="leadvector.ai" />
        <rect x="36" y="82" width="300" height="34" fill={P} />
        <rect x="36" y="126" width="220" height="34" fill={P} />
        <rect x="36" y="180" width="110" height="40" fill={H} />
        <rect x="130" y="190" width="510" height="310" fill={B} />
        <Win x={140} y={200} w={500} h={300} url="app.leadvector.ai" />
        <rect x="150" y="250" width="86" height="240" fill={P} opacity=".25" />
        {[70, 120, 90, 180, 140].map((h, i) => (
          <rect
            key={i}
            className="rise"
            style={wait(0.2 + i * 0.07)}
            x={262 + i * 70}
            y={472 - h}
            width="60"
            height={h}
            fill={i === 3 ? H : P}
          />
        ))}
      </Figure>
    ),
    problem: (
      <Figure
        box="0 0 640 480"
        alt={t("A wall of decimal scores, with one good lead lost somewhere in the middle.")}
      >
        {many(60, (i) => {
          const x = (i % 5) * 131;
          const y = 32 + Math.floor(i / 5) * 40;
          const hit = i === 33;
          return (
            <g key={i}>
              {hit && (
                <rect
                  className="pop"
                  style={wait(0.7)}
                  x={x - 8}
                  y={y - 29}
                  width="124"
                  height="39"
                  fill={H}
                />
              )}
              <T x={x} y={y} size={30} fill={hit ? OH : P}>
                {(hit ? 0.9312 : ((i * 7919 + 1237) % 8999) / 10000).toFixed(4)}
              </T>
            </g>
          );
        })}
      </Figure>
    ),
    built: [
      <Scores key="a" />,
      <Figure
        key="b"
        box="0 0 640 380"
        alt={t("A client's own tools connect through Membrane into LeadVector.")}
      >
        {[t("Companies"), t("Deals"), t("Contacts")].map((name, i) => (
          <g key={name}>
            <Line d={`M180 ${46 + i * 124}H300V170H420`} at={i * 0.1} />
            <rect y={i * 124} width="200" height="92" fill={P} />
            <T x={100} y={56 + i * 124} size={28} fill={B} fit={185} mid>
              {name}
            </T>
          </g>
        ))}
        <rect x="262" y="0" width="76" height="340" fill={H} />
        <text
          transform="translate(312 170) rotate(-90)"
          textAnchor="middle"
          fontSize="40"
          letterSpacing="-1.4"
          fill={OH}
        >
          Membrane
        </text>
        <rect x="400" y="80" width="240" height="180" fill={P} />
        <T x={520} y={181} size={32} fill={B} mid>
          LeadVector
        </T>
      </Figure>,
      <Figure
        key="c"
        box="0 0 640 400"
        alt={t("The same dashboard on a desktop, a tablet and a phone.")}
      >
        {(
          [
            [0, 0, 480, 340],
            [330, 90, 210, 290],
            [500, 170, 140, 230],
          ] as const
        ).map(([x, y, w, h], k) => (
          <g key={k}>
            <rect x={x - 8} y={y - 8} width={w + 16} height={h + 16} fill={B} />
            <rect x={x} y={y} width={w} height={h} fill={P} />
            <rect
              x={x + 16}
              y={y + 16}
              width={w * 0.5}
              height="18"
              fill={B}
            />
            {many(k === 0 ? 5 : 3, (i) => {
              const step = (Math.min(w, 320) - 32) / (k === 0 ? 5 : 3);
              const tall = (h - 90) * [0.5, 0.95, 0.35, 0.7, 0.55][i];
              return (
                <rect
                  key={i}
                  className="rise"
                  style={wait(k * 0.15 + i * 0.05)}
                  x={x + 16 + i * step}
                  y={y + h - 16 - tall}
                  width={step - 6}
                  height={tall}
                  fill={i === 1 ? H : B}
                />
              );
            })}
          </g>
        ))}
      </Figure>,
    ],
    outcome: (
      <Shot
        slug="leadvector"
        alt={t("LeadVector's homepage: Generate, Score and Close, with the dashboard below")}
      />
    ),
  }),

  "indonesia-dashboard": ({ t, number }) => ({
    overview: (
      <Figure
        box="0 0 640 262"
        alt={t("A paper map of Indonesia, from Sumatra to Papua.")}
      >
        {isles.map((d, i) => (
          <path
            key={d}
            className="pop"
            style={wait(i * 0.09)}
            d={d}
            fill={i === 1 || i === 3 || i === 7 ? H : P}
          />
        ))}
      </Figure>
    ),
    problem: (
      <Figure
        box="0 0 640 480"
        alt={t("A sheet with row after row of data, far more than a screen can hold. Only a small frame of it is in view.")}
      >
        {many(40, (r) => (
          <path
            key={r}
            d={`M0 ${6 + r * 12}H640`}
            stroke={P}
            strokeWidth="6"
            strokeDasharray={`${60 + ((r * 37) % 50)} 8 ${30 + ((r * 53) % 70)} 8`}
          />
        ))}
        <g className="pop" style={wait(0.4)}>
          <rect
            x="110"
            y="146"
            width="420"
            height="188"
            fill={H}
            stroke={B}
            strokeWidth="12"
          />
          <T x={320} y={248} size={82} fill={OH} mid>
            {number(50000)}
          </T>
          <T x={320} y={298} size={34} fill={OH} mid fit={380}>
            {t("rows in one list")}
          </T>
        </g>
      </Figure>
    ),
    built: [
      <Figure
        key="a"
        box="0 0 640 420"
        alt={t("One island picked on the map opens into its own chart.")}
      >
        <g transform="scale(.62)">
          {isles.map((d, i) => (
            <path key={d} d={d} fill={i === 3 ? H : P} />
          ))}
        </g>
        <Line d="M232 104V230H300" at={0.1} to={H} />
        <g className="pop" style={wait(0.5)}>
          <rect x="290" y="160" width="350" height="260" fill={H} />
          <T x={312} y={204} size={32} fill={OH} fit={300}>
            {t("Sulawesi")}
          </T>
        </g>
        {[64, 104, 82, 160, 122].map((h, i) => (
          <rect
            key={i}
            className="rise"
            style={wait(0.7 + i * 0.07)}
            x={312 + i * 62}
            y={400 - h}
            width="54"
            height={h}
            fill={OH}
          />
        ))}
      </Figure>,
      <LongList key="b" />,
      <Figure
        key="c"
        box="0 0 640 330"
        alt={t("A line chart whose newest point has just arrived.")}
      >
        {many(4, (i) => (
          <rect key={i} y={80 + i * 80} width="640" height="5" fill={P} opacity=".3" />
        ))}
        <Line d="M0 290L80 250L160 268L240 190L320 214L400 140L480 160L570 70" />
        <g className="pop" style={wait(0.8)}>
          <circle cx="570" cy="70" r="26" fill={H} />
          <rect x="390" y="0" width="140" height="56" fill={H} />
          <T x={460} y={38} size={32} fill={OH} mid fit={124}>
            {t("Just in")}
          </T>
        </g>
      </Figure>,
      <Figure
        key="d"
        box="0 0 640 380"
        alt={t("The Tab and Enter keys, a button with a clear focus ring, and letters at a readable contrast.")}
      >
        <rect width="200" height="110" fill={P} />
        <T x={22} y={70} size={42} fill={B}>
          Tab
        </T>
        <rect x="216" width="200" height="110" fill={P} />
        <T x={238} y={70} size={42} fill={B}>
          Enter
        </T>
        <rect
          className="pop"
          style={wait(0.4)}
          x="8"
          y="150"
          width="400"
          height="130"
          fill="none"
          stroke={H}
          strokeWidth="14"
        />
        <rect x="30" y="172" width="356" height="86" fill={P} />
        <T x={208} y={228} size={40} fill={B} mid fit={330}>
            {t("Open the map")}
          </T>
        <rect x="440" width="200" height="288" fill={H} />
        <T x={540} y={172} size={110} fill={OH} mid>
          Aa
        </T>
        <T x={0} y={345} fit={640}>
            {t("Keyboard, screen reader, contrast.")}
          </T>
      </Figure>,
    ],
    outcome: (
      <Figure
        box="0 0 640 430"
        alt={t("The address idie.bappenas.go.id above 34 tiles, one for each province.")}
      >
        <rect width="640" height="96" fill={P} />
        <T x={24} y={64} size={46} fill={B}>
          idie.bappenas.go.id
        </T>
        {many(34, (i) => (
          <rect
            key={i}
            className="pop"
            style={wait(i * 0.025)}
            x={(i % 9) * 71.4}
            y={112 + Math.floor(i / 9) * 70}
            width="65"
            height="62"
            fill={H}
          />
        ))}
        <T x={0} y={424} size={30} fit={640}>
            {t("One tile for each province.")}
          </T>
      </Figure>
    ),
  }),

  upliftarray: ({ t, days }) => ({
    overview: (
      <Figure
        box="0 0 640 460"
        alt={t("A student looks at four counselors and chooses one.")}
      >
        {many(4, (i) => (
          <g key={i} transform={`translate(${i * 164} 0)`}>
            <rect width="148" height="180" fill={i === 2 ? H : P} />
            <g transform="translate(74 180) scale(.82)">
              <Person x={0} y={0} fill={i === 2 ? OH : B} />
            </g>
          </g>
        ))}
        <Line d="M402 180V236H320V290" to={H} at={0.2} />
        <Person x={320} y={460} fill={P} />
      </Figure>
    ),
    problem: (
      <Figure
        box="0 0 640 480"
        alt={t("A circle cut into three separate slices, one each for student, counselor and admin.")}
      >
        <path d="M312 222V2A238 238 0 0 0 106 346Z" fill={P} />
        <path d="M328 222V2A238 238 0 0 1 534 346Z" fill={H} />
        <path
          d="M320 240L514 364A238 238 0 0 1 126 364Z"
          fill="none"
          stroke={P}
          strokeWidth="10"
        />
        <T x={208} y={196} size={34} fill={B} mid fit={150}>
            {t("Student")}
          </T>
        <T x={424} y={196} size={29} fill={OH} mid fit={160}>
            {t("Counselor")}
          </T>
        <T x={320} y={392} size={34} mid fit={240}>
            {t("Admin")}
          </T>
      </Figure>
    ),
    built: [
      <Access
        key="a"
        label={t("Sign in as")}
        people={[t("Student"), t("Counselor"), t("Admin")]}
        rows={[
          { text: t("Choose a counselor"), who: 0 },
          { text: t("Set availability"), who: 1 },
          { text: t("Write session notes"), who: 1 },
          { text: t("Manage the system"), who: 2 },
        ]}
        note={t("Checked on the screen and again on the server.")}
      />,
      <Figure
        key="b"
        box="0 0 640 400"
        alt={t("A week of open times with one booked.")}
      >
        {days().slice(0, 5).map((day, i) => (
          <T key={day} x={i * 130} y={28} fit={122}>
            {day}
          </T>
        ))}
        {many(20, (i) => {
          const open = [1, 5, 7, 8, 13, 15, 19].includes(i);
          return (
            <rect
              key={i}
              x={(i % 5) * 130}
              y={48 + Math.floor(i / 5) * 88}
              width="120"
              height="78"
              fill={P}
              opacity={open ? 1 : 0.16}
            />
          );
        })}
        <g className="pop" style={wait(0.5)}>
          <rect x="260" y="136" width="120" height="78" fill={H} />
          <T x={320} y={183} size={23} fill={OH} mid fit={110}>
            {t("Booked")}
          </T>
        </g>
      </Figure>,
      <Figure
        key="c"
        box="0 0 640 380"
        alt={t("Two people in two video frames, joined by a live connection.")}
      >
        {[0, 370].map((x, i) => (
          <g key={x}>
            <rect x={x} y="110" width="270" height="270" fill={i ? H : P} />
            <Person x={x + 135} y={380} fill={i ? OH : B} />
          </g>
        ))}
        {many(3, (i) => (
          <Line
            key={i}
            at={i * 0.15}
            d={`M${135 + i * 34} 110V${10 + i * 34}H${505 - i * 34}V110`}
          />
        ))}
      </Figure>,
      <Figure
        key="d"
        box="0 0 640 372"
        alt={t("Three flows, sign up, book and call, each with a tick.")}
      >
        {[t("Sign up"), t("Book a session"), t("Join the call")].map((name, i) => (
          <g key={name}>
            <rect y={i * 128} width="640" height="116" fill={P} />
            <T x={28} y={i * 128 + 74} size={44} fill={B} fit={480}>
              {name}
            </T>
            <rect x="524" y={i * 128} width="116" height="116" fill={H} />
            <Line
              to={OH}
              at={0.2 + i * 0.25}
              d={`M554 ${i * 128 + 60}L575 ${i * 128 + 82}L612 ${i * 128 + 36}`}
            />
          </g>
        ))}
      </Figure>,
    ],
    outcome: (
      <Figure
        box="0 0 640 440"
        alt={t("Two people talking inside a room with its door shut.")}
      >
        <path
          d="M8 440V8H632V440"
          fill="none"
          stroke={P}
          strokeWidth="16"
        />
        <g className="pop" style={wait(0.2)}>
          <path d="M60 60H300V150H190L160 186V150H60Z" fill={P} />
          <rect x="84" y="82" width="180" height="14" fill={B} />
          <rect x="84" y="112" width="120" height="14" fill={B} />
        </g>
        <g className="pop" style={wait(0.7)}>
          <path d="M340 90H580V180H480V216L450 180H340Z" fill={H} />
          <rect x="364" y="112" width="180" height="14" fill={OH} />
          <rect x="364" y="142" width="90" height="14" fill={OH} />
        </g>
        <Person x={160} y={440} fill={P} />
        <Person x={480} y={440} fill={H} />
      </Figure>
    ),
  }),
};

/** A tea packet with a cup on its label */
function Packet({
  x,
  y,
  fill = P,
  label = B,
  no,
}: {
  x: number;
  y: number;
  fill?: string;
  label?: string;
  no?: string;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M10 0H106V22H116V150H0V22H10Z" fill={fill} />
      <rect y="22" width="116" height="6" fill={label} />
      {no ? (
        <T x={58} y={110} size={50} fill={label} mid>
          {no}
        </T>
      ) : (
        <path
          d="M30 72H78V80H92V106H76Q70 118 54 118Q32 118 30 96ZM78 88V98H84V88Z"
          fill={label}
          fillRule="evenodd"
        />
      )}
    </g>
  );
}

/** New Fast Tea has a page of its own, so its drawings are placed by hand there */
export const teaFigures = ({ t }: Words) => ({
  doubt: (
    <Figure
      box="0 0 640 490"
      alt={t("A shelf of fifteen matching tea packets. Only one, Batch No. 10, was banned.")}
    >
      {many(15, (i) =>
        i === 7 ? null : (
          <Packet
            key={i}
            x={(i % 5) * 131}
            y={Math.floor(i / 5) * 170}
          />
        ),
      )}
      <g className="pop" style={wait(0.5)}>
        <Packet x={262} y={170} fill={H} label={OH} no="10" />
      </g>
    </Figure>
  ),
  proof: (
    <Figure
      box="0 0 640 500"
      alt={t("A packet of Batch No. 14 beside its lab report: seven dyes tested, none detected.")}
    >
      <Line d="M170 250H270" to={H} />
      <g transform="translate(0 118) scale(1.7)">
        <Packet x={0} y={0} fill={H} label={OH} no="14" />
      </g>
      <rect x="250" width="390" height="500" fill={P} />
      <T x={278} y={56} size={36} fill={B} fit={340}>
            {t("Lab report")}
          </T>
      {many(7, (i) => (
        <g key={i}>
          <rect
            x="278"
            y={92 + i * 46}
            width={[190, 220, 150, 170, 205, 140, 160][i]}
            height="18"
            fill={B}
          />
          <Line
            to={B}
            at={0.3 + i * 0.12}
            d={`M568 ${99 + i * 46}L582 ${113 + i * 46}L608 ${84 + i * 46}`}
          />
        </g>
      ))}
      <T x={278} y={464} size={36} fill={B} fit={340}>
            {t("None detected")}
          </T>
    </Figure>
  ),
});
