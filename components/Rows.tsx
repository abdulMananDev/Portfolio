"use client";
import { useEffect, useRef, useState } from "react";
import { useWords } from "./language/Speak";
import { onNightChange } from "@/lib/night";

const ROWS = 200_000;

/** Starts the chart. Returns how to stop it, or null without a graphics card. */
function start(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", {
    antialias: false,
    premultipliedAlpha: false,
  });
  if (!gl) return null;
  const program = gl.createProgram()!;
  for (const [type, source] of [
    [
      gl.VERTEX_SHADER,
      `uniform float t,k,bars,px,mx,near;flat out float hot;
      float h(uint n){n=(n<<13U)^n;n=n*(n*n*15731U+789221U)+1376312589U;return float(n&0x7fffffffU)/2147483647.;}
      void main(){
        uint n=uint(gl_VertexID);float a=h(n*3U+1U),b=h(n*3U+2U),c=h(n*3U+3U);
        float at=a*bars,i=floor(at),u=(i+.5)/bars;
        float tall=.40+.17*sin(u*9.+1.)+.13*sin(u*23.+t*.5)+.10*sin(i*2.4+t*.8);
        float d=(u-mx)*bars;float lift=exp(-d*d*.09)*near;
        tall=mix(tall,.97,lift*.85);
        vec2 home=vec2((i+.09+.82*(at-i))/bars,b*tall);
        vec2 loose=vec2(h(n*7U+5U)+.02*sin(t+c*40.),h(n*7U+9U)+.03*cos(t*.8+c*50.));
        float s=smoothstep(c*.5,c*.5+.5,k);
        vec2 p=mix(loose,home,s);
        hot=step(abs(d),.5)*step(.5,near)*step(.9,s);
        gl_Position=vec4(p*2.-1.,0.,1.);gl_PointSize=px;}`,
    ],
    [
      gl.FRAGMENT_SHADER,
      `uniform vec3 ink,glow;flat in float hot;out vec4 o;void main(){o=vec4(mix(ink,glow,hot),1.);}`,
    ],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(
      shader,
      `#version 300 es\nprecision highp float;\n${source}`,
    );
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  gl.useProgram(program);
  const u = (name: string) => gl.getUniformLocation(program, name);
  const at = Object.fromEntries(
    ["t", "k", "bars", "px", "mx", "near", "ink", "glow"].map((n) => [n, u(n)]),
  );

  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const goal = { x: 0.5, near: 0 };
  const now = { x: 0.5, near: 0, k: still ? 1 : 0 };
  let time = 0;
  let last = 0;
  let frame = 0;

  // The build may shorten #ffffff to #fff
  const color = (name: string) => {
    const hex = getComputedStyle(canvas).getPropertyValue(name).trim();
    const pairs = hex.length === 4 ? hex.replace(/[^#]/g, "$&$&") : hex;
    return [1, 3, 5].map((i) => parseInt(pairs.slice(i, i + 2), 16) / 255);
  };
  const paint = () => {
    gl.uniform3fv(at.ink, color("--dot"));
    gl.uniform3fv(at.glow, color("--dot-hot"));
  };
  const draw = () => {
    const density = Math.min(devicePixelRatio || 1, 2);
    const w = Math.round(canvas.clientWidth * density);
    const h = Math.round(canvas.clientHeight * density);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
    gl.uniform1f(at.t, time);
    gl.uniform1f(at.k, now.k);
    gl.uniform1f(
      at.bars,
      Math.max(16, Math.min(56, Math.round(canvas.clientWidth / 26))),
    );
    gl.uniform1f(at.px, 1.15 * density);
    gl.uniform1f(at.mx, now.x);
    gl.uniform1f(at.near, now.near);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, ROWS);
  };
  const tick = (ms: number) => {
    const dt = Math.min(ms - last, 60) / 1000;
    last = ms;
    if (!still) {
      time += dt;
      const box = canvas.getBoundingClientRect();
      const shown = (window.innerHeight - box.top) / box.height;
      const want = Math.max(0, Math.min(1, (shown - 0.25) / 0.6));
      now.k += (want - now.k) * (1 - Math.exp(-dt * 7));
    }
    const ease = still ? 1 : 1 - Math.exp(-dt * 12);
    now.x += (goal.x - now.x) * ease;
    now.near += (goal.near - now.near) * ease;
    draw();
    frame = requestAnimationFrame(tick);
  };
  const seen = new IntersectionObserver(([e]) => {
    cancelAnimationFrame(frame);
    if (!e.isIntersecting) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  });
  const unwatch = onNightChange(() => {
    paint();
    draw();
  });
  const move = (e: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    goal.x = (e.clientX - box.left) / box.width;
    goal.near = 1;
  };
  const leave = () => (goal.near = 0);
  canvas.addEventListener("pointermove", move, { passive: true });
  canvas.addEventListener("pointerdown", move, { passive: true });
  canvas.addEventListener("pointerleave", leave);
  paint();
  seen.observe(canvas);
  return () => {
    cancelAnimationFrame(frame);
    seen.disconnect();
    unwatch();
    canvas.removeEventListener("pointermove", move);
    canvas.removeEventListener("pointerdown", move);
    canvas.removeEventListener("pointerleave", leave);
  };
}

/**
 * 200,000 dots, one per row of data. They arrive as noise, settle into a live
 * chart as the section scrolls in, and the bar under the pointer stands up.
 * Every position is worked out on the graphics card from the dot's number.
 */
export default function Rows() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [works, setWorks] = useState(true);
  const { t, number } = useWords();

  // Set up only when someone scrolls near it
  useEffect(() => {
    let stop: (() => void) | null = null;
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        near.disconnect();
        stop = start(ref.current!);
        if (!stop) setWorks(false);
      },
      { rootMargin: "100% 0px" },
    );
    near.observe(ref.current!);
    return () => {
      near.disconnect();
      stop?.();
    };
  }, []);

  if (!works) return null;
  return (
    <div data-needs-script className="mt-16 md:mt-[8vw]">
      <p className="gutter flex flex-wrap items-end gap-x-[2vw] gap-y-2">
        <b className="display text-[calc(clamp(64px,13vw,270px)*var(--fit,1))]">
          {number(200000)}
        </b>{" "}
        <span className="max-w-[15ch] pb-[0.2em] text-[clamp(20px,1.9vw,36px)] font-extrabold leading-[1.08] tracking-[-0.025em]">
          {t("rows, one dot each. Run across them.")}
        </span>
      </p>
      <canvas
        ref={ref}
        role="img"
        aria-label={t("200,000 dots settling into a live bar chart")}
        className="mt-6 block w-full h-[clamp(260px,46svh,560px)]"
      />
    </div>
  );
}
