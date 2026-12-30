/** When Manan can work, in Delhi time. He set these limits himself. */
export const FROM = 7;
export const TO = 23;
/** Delhi is ahead of UTC by this much all year */
const DELHI = 5.5;
/** Length of the visitor's day */
export const DAY = 8;

export type Span = [start: number, end: number];

export const cities: [name: string, zone: string][] = [
  ["San Francisco", "America/Los_Angeles"],
  ["Chicago", "America/Chicago"],
  ["New York", "America/New_York"],
  ["Toronto", "America/Toronto"],
  ["London", "Europe/London"],
  ["Berlin", "Europe/Berlin"],
  ["Dubai", "Asia/Dubai"],
  ["Delhi", "Asia/Kolkata"],
  ["Singapore", "Asia/Singapore"],
  ["Tokyo", "Asia/Tokyo"],
  ["Sydney", "Australia/Sydney"],
];

export function visitorZone() {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  return zone === "Asia/Calcutta" ? "Asia/Kolkata" : zone;
}
export const cityOf = (zone: string) =>
  cities.find((c) => c[1] === zone)?.[0] ??
  zone.split("/").pop()!.replaceAll("_", " ");

/** Hours ahead of UTC on a given day, so summer time is included */
function offset(zone: string, at: Date) {
  const name = new Intl.DateTimeFormat("en-US", {
    timeZone: zone,
    timeZoneName: "longOffset",
  })
    .formatToParts(at)
    .find((p) => p.type === "timeZoneName")!.value;
  const [, sign, h, m] = name.match(/([+-])(\d+):(\d+)/) ?? ["", "+", "0", "0"];
  return (sign === "-" ? -1 : 1) * (+h + +m / 60);
}

const wrap = (h: number) => ((h % 24) + 24) % 24;

/** Everything the chart needs, in the visitor's hours from midnight to midnight */
export function compare(zone: string, at: Date) {
  const ahead = DELHI - offset(zone, at);
  // Delhi's day can run past the visitor's midnight, which cuts it in two
  const mine = [-24, 0, 24]
    .map((k): Span => [
      Math.max(0, FROM - ahead + k),
      Math.min(24, TO - ahead + k),
    ])
    .filter(([a, b]) => b > a);
  const utc = at.getUTCHours() + at.getUTCMinutes() / 60;
  const shared = (start: number) =>
    mine
      .map(([a, b]): Span => [Math.max(a, start), Math.min(b, start + DAY)])
      .filter(([a, b]) => b > a);
  return {
    mine,
    shared,
    now: wrap(utc + DELHI - ahead),
    delhi: wrap(utc + DELHI),
    toDelhi: (h: number) => wrap(h + ahead),
  };
}

export const total = (spans: Span[]) =>
  spans.reduce((n, [a, b]) => n + b - a, 0);

/** 14.5 becomes 2:30pm */
export function clock(h: number) {
  const minutes = Math.round(wrap(h) * 60) % 1440;
  const hour = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return `${hour % 12 || 12}${rest ? `:${String(rest).padStart(2, "0")}` : ""}${hour < 12 ? "am" : "pm"}`;
}

export function length(h: number): [amount: string, unit: string] {
  if (h > 0 && h < 1) return [String(Math.round(h * 60)), "minutes"];
  return [String(+h.toFixed(2)), h === 1 ? "hour" : "hours"];
}
