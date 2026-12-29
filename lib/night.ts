/** Night mode, and the searchlight that switches it on. */
const KEY = "theme";
const html = () => document.documentElement;

export const isNight = () => html().dataset.theme === "dark";

export function onNightChange(fn: () => void) {
  const watch = new MutationObserver(fn);
  watch.observe(html(), { attributeFilter: ["data-theme"] });
  return () => watch.disconnect();
}

/** Runs before the first paint, so the page never flashes the wrong colours. */
export const NIGHT_SCRIPT = `(function(){var t;try{t=localStorage.getItem("${KEY}")}catch(e){}
if(t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches)document.documentElement.dataset.theme="dark"})()`;

function set(night: boolean) {
  if (night) html().dataset.theme = "dark";
  else delete html().dataset.theme;
  try {
    localStorage.setItem(KEY, night ? "dark" : "light");
  } catch {
    // Private windows can refuse storage; the switch still works for this visit
  }
}

/** A lamp at the switch, a disc of light on the page, and the beam between them. */
function createSignal(lamp: { x: number; y: number }) {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const r = Math.min(w * 0.36, h * 0.27);
  const x = w * (w > h ? 0.4 : 0.5);
  const y = h * 0.56;
  // The beam touches the disc where lines from the lamp graze its edge
  const far = Math.hypot(x - lamp.x, y - lamp.y);
  const toLamp = Math.atan2(lamp.y - y, lamp.x - x);
  const open = Math.acos(Math.min(1, r / far));
  const edge = (a: number) =>
    `${x + Math.cos(toLamp + a) * r} ${y + Math.sin(toLamp + a) * r}`;

  const el = document.createElement("div");
  el.className = "signal";
  el.setAttribute("aria-hidden", "true");
  el.innerHTML = `<svg width="${w}" height="${h}"><g class="signal-swing" style="transform-origin:${lamp.x}px ${lamp.y}px">
    <path class="signal-beam" d="M${lamp.x} ${lamp.y}L${edge(open)}L${edge(-open)}Z"/>
    <circle class="signal-disc" cx="${x}" cy="${y}" r="${r}"/>
    <path class="signal-mark" transform="translate(${x - r * 0.8} ${y - r * 0.5}) scale(${(r * 1.6) / 100})" d="M0 8L31 0L50 27L69 0L100 8L89 62L71 47V31L50 60L29 31V47L11 62Z"/>
  </g></svg>`;
  const vars = {
    "--sx": `${x}px`,
    "--sy": `${y}px`,
    "--sr": `${r}px`,
    // Far enough to clear the furthest corner
    "--far": `${Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) + 2}px`,
  };
  for (const [k, v] of Object.entries(vars)) html().style.setProperty(k, v);
  return {
    el,
    clear: () => {
      el.remove();
      delete html().dataset.signal;
      for (const k in vars) html().style.removeProperty(k);
    },
  };
}

let busy = false;

/** Night spreads out of the disc of light; day closes it back in. */
export async function toggleNight(button: HTMLElement) {
  if (busy) return;
  const night = !isNight();
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    return set(night);

  busy = true;
  const b = button.getBoundingClientRect();
  const signal = createSignal({
    x: b.left + b.width / 2,
    y: b.top + b.height / 2,
  });
  try {
    html().dataset.signal = night ? "on" : "off";
    document.body.append(signal.el);
    await new Promise((done) => setTimeout(done, night ? 480 : 300));
    const change = () => {
      signal.el.remove();
      set(night);
    };
    if (document.startViewTransition)
      await document.startViewTransition(change).finished;
    else change();
  } finally {
    if (isNight() !== night) set(night);
    signal.clear();
    busy = false;
  }
}
