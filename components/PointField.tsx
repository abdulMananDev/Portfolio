"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

// Every point's position is computed on the GPU from three random seeds, so
// JavaScript only updates a few uniforms per frame however many points there are.
const VERTEX = `
attribute vec3 seed;
uniform float time, morph, dpr, aspect;
uniform vec2 pointer;
varying float alpha;

float field(vec3 p) {
  return sin(p.x * 3.1 + sin(p.y * 2.3)) * sin(p.y * 3.7 + p.z * 1.9)
       + 0.5 * sin(p.z * 6.1 + p.x * 4.3) * sin(p.y * 7.3 - p.x * 2.1);
}

void main() {
  // Globe
  float lat = acos(2.0 * seed.x - 1.0);
  float lon = seed.y * 6.28318;
  // A share of the points draws the latitude and longitude grid
  float grid = step(fract(seed.z * 7.0), 0.34);
  float ring = step(0.5, fract(seed.z * 91.0));
  lat = mix(lat, mix((floor(seed.x * 11.0) + 1.0) * 0.261799, seed.x * 3.14159, ring), grid);
  lon = mix(lon, floor(seed.y * 24.0) * 0.261799, grid * ring);
  vec3 g = vec3(sin(lat) * cos(lon), cos(lat), sin(lat) * sin(lon));
  float land = smoothstep(0.0, 0.32, field(g * 1.25));
  float r = 1.0 + 0.05 * land * seed.z;
  float a = time * 0.09;
  g.xz = mat2(cos(a), -sin(a), sin(a), cos(a)) * g.xz;
  g.xy = mat2(0.93, -0.36, 0.36, 0.93) * g.xy;
  float wide = step(1.0, aspect);
  vec3 globe = g * r * mix(0.62, 0.86, wide) + vec3(mix(0.2, aspect * 0.42, wide), mix(0.36, 0.2, wide), 0.0);
  float globeAlpha = max(mix(0.12, 1.0, land), grid * 0.5) * mix(0.1, 1.0, smoothstep(-0.1, 0.35, g.z));

  // Terrain
  vec2 t = vec2(seed.x * 2.0 - 1.0, seed.y);
  float h = sin(t.x * 5.0 + time * 0.35) * cos(t.y * 7.0 - time * 0.22)
          + 0.45 * sin(t.x * 13.0 - t.y * 9.0 + time * 0.3);
  float depth = 0.55 + t.y * 1.7;
  vec3 terrain = vec3(t.x * 2.6 * aspect / depth, (h * 0.17 - 0.72) / depth + 0.3, 0.0);
  float terrainAlpha = (0.25 + 0.6 * smoothstep(-0.3, 1.0, h)) * (1.0 - t.y * 0.75);

  // Points leave at slightly different moments
  float m = smoothstep(seed.z * 0.45, 0.55 + seed.z * 0.45, morph);
  vec3 p = mix(globe, terrain, m);
  p.xy += sin(m * 3.14159) * (seed.zx - 0.5) * 0.7;

  vec2 away = p.xy - pointer;
  float d = length(away);
  p.xy += normalize(away + 0.0001) * 0.16 * exp(-d * d * 22.0);

  alpha = mix(globeAlpha, terrainAlpha, m);
  gl_Position = vec4(p.x / aspect, p.y, 0.0, 1.0);
  gl_PointSize = dpr * mix(1.3, 2.0, seed.z);
}`;

const FRAGMENT = `
precision mediump float;
varying float alpha;
void main() { gl_FragColor = vec4(1.0, 1.0, 1.0, alpha); }`;

const MIN_POINTS = 12500;

export default function PointField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", {
      antialias: false,
      alpha: true,
      premultipliedAlpha: false,
    });
    if (!canvas || !gl) return;

    const program = gl.createProgram()!;
    for (const [type, source] of [
      [gl.VERTEX_SHADER, VERTEX],
      [gl.FRAGMENT_SHADER, FRAGMENT],
    ] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    let points = window.innerWidth < 768 ? 60000 : 200000;
    const seeds = new Float32Array(points * 3);
    for (let i = 0; i < seeds.length; i++) seeds[i] = Math.random();
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, seeds, gl.STATIC_DRAW);
    const seed = gl.getAttribLocation(program, "seed");
    gl.enableVertexAttribArray(seed);
    gl.vertexAttribPointer(seed, 3, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const uTime = uniform("time");
    const uMorph = uniform("morph");
    const uPointer = uniform("pointer");
    const uAspect = uniform("aspect");
    const uDpr = uniform("dpr");

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const target = { x: 9, y: 9 };
    const pointer = { x: 9, y: 9 };
    let aspect = 1;
    let time = 4;
    let last = 0;
    let slow = 0;
    let frame = 0;
    let visible = true;

    const draw = () => {
      const morph = still.matches
        ? 0
        : Math.min(
            1,
            Math.max(0, window.scrollY / (canvas.clientHeight * 0.75)),
          );
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(uTime, time);
      gl.uniform1f(uMorph, morph);
      gl.uniform2f(uPointer, pointer.x, pointer.y);
      gl.drawArrays(gl.POINTS, 0, points);
    };

    const loop = (now: number) => {
      const dt = last ? now - last : 16;
      last = now;
      if (!pausedRef.current) time += Math.min(dt, 50) / 1000;
      pointer.x += (target.x - pointer.x) * 0.12;
      pointer.y += (target.y - pointer.y) * 0.12;
      draw();
      // Halve the load on devices that can't hold about 30fps
      slow = dt > 34 && dt < 1000 ? slow + 1 : Math.max(0, slow - 1);
      if (slow > 20 && points > MIN_POINTS) {
        points = Math.floor(points / 2);
        slow = 0;
        setCount(points);
      }
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (still.matches) draw();
      else if (visible) frame = requestAnimationFrame(loop);
    };

    const resize = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      aspect = canvas.width / canvas.height;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(uAspect, aspect);
      gl.uniform1f(uDpr, dpr);
      setCount(points);
      draw();
    });
    resize.observe(canvas);

    const onScreen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    onScreen.observe(canvas);

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const box = canvas.getBoundingClientRect();
      const x = (((e.clientX - box.left) / box.width) * 2 - 1) * aspect;
      const y = 1 - ((e.clientY - box.top) / box.height) * 2;
      if (target.x === 9) Object.assign(pointer, { x, y });
      Object.assign(target, { x, y });
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    still.addEventListener("change", start);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      onScreen.disconnect();
      window.removeEventListener("pointermove", onPointer);
      still.removeEventListener("change", start);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full"
      />
      {count > 0 && (
        <div className="absolute z-10 right-[clamp(20px,4vw,64px)] top-24 md:top-auto md:bottom-10 flex items-center gap-3 rounded-full bg-cobalt pl-4 text-sm">
          <span className="tabular-nums">
            {count.toLocaleString("en-US")} points, drawn live
          </span>
          <button
            type="button"
            onClick={() => {
              pausedRef.current = !paused;
              setPaused(!paused);
            }}
            aria-label={paused ? "Play animation" : "Pause animation"}
            className="motion-reduce:hidden grid place-items-center w-11 h-11 rounded-full border border-white/50 bg-cobalt hover:bg-white hover:text-cobalt transition-colors"
          >
            {paused ? <Play size={15} /> : <Pause size={15} />}
          </button>
        </div>
      )}
    </>
  );
}
