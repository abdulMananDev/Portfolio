import { projects } from "@/lib/projects";
import type { Layout } from "./islands";
import type { Relief } from "./relief.worker";

const rgb = (hex: string) =>
  [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
const vec3 = (hex: string) =>
  `vec3(${rgb(hex)
    .map((v) => v.toFixed(4))
    .join()})`;
const COUNT = projects.length;
const list = (type: string, items: string[]) =>
  `${type}[${items.length}](${items.join()})`;

function createProgram(gl: WebGL2RenderingContext, vs: string, fs: string) {
  const program = gl.createProgram()!;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vs],
    [gl.FRAGMENT_SHADER, fs],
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
  // Asking about a program that is still compiling freezes the page, so wait
  const later = gl.getExtension("KHR_parallel_shader_compile");
  let done = false;
  const cache: Record<string, WebGLUniformLocation | null> = {};
  return {
    u: (name: string) => (cache[name] ??= gl.getUniformLocation(program, name)),
    ready() {
      if (done) return true;
      if (
        later &&
        !gl.getProgramParameter(program, later.COMPLETION_STATUS_KHR)
      )
        return false;
      if (
        !gl.getProgramParameter(program, gl.LINK_STATUS) &&
        !gl.isContextLost()
      )
        console.error(gl.getProgramInfoLog(program));
      gl.useProgram(program);
      return (done = true);
    },
  };
}

/** Matches the canvas to the screen. Returns its size. */
function fit(
  gl: WebGL2RenderingContext,
  size: { w: number; h: number },
  density: number,
): [number, number] {
  const c = gl.canvas;
  const w = Math.max(1, Math.round(size.w * density));
  const h = Math.max(1, Math.round(size.h * density));
  if (c.width !== w || c.height !== h) {
    c.width = w;
    c.height = h;
    gl.viewport(0, 0, w, h);
  }
  return [w, h];
}

export type View = {
  /** Size on the page. Kept here, because measuring it every frame is slow */
  w: number;
  h: number;
  x: number;
  y: number;
  zoom: number;
  tiltX: number;
  tiltY: number;
  /** 0 = islands under water, 1 = fully risen */
  rise: number;
  /** Highlighted island, or -1 */
  focus: number;
  /** Drops below 1 when the device can't keep up */
  sharp: number;
  /** 0 = day, 1 = night */
  night: number;
};

/** The paper landscape: 17 sheets, each casting a shadow on the one below. */
export function createLand(canvas: HTMLCanvasElement, layout: Layout) {
  const gl = canvas.getContext("webgl2", { antialias: false, alpha: false });
  if (!gl) return null;
  const { u, ready } = createProgram(
    gl,
    `out vec2 uv;void main(){vec2 v=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;uv=v;gl_Position=vec4(v,0.,1.);}`,
    `in vec2 uv;out vec4 o;
    uniform sampler2D map;uniform vec2 cam,tilt,bnd;uniform float zoom,asp,rise,focus,night;
    const float N=17.,SEA=7.;
    float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
    float H(vec2 p){float h=textureLod(map,p/bnd*.5+.5,0.).r;float low=min(h,.36);return (low+(h-low)*rise)*N;}
    vec3 deep(float t){return t<.5?mix(vec3(.008,.012,.07),vec3(.02,.05,.24),t*2.):mix(vec3(.02,.05,.24),vec3(.13,.24,.50),(t-.5)*2.);}
    vec3 sea(float t){if(night>.5)return deep(t);return t<.5?mix(vec3(.035,.05,.34),vec3(.09,.16,.86),t*2.):mix(vec3(.09,.16,.86),vec3(.42,.68,.95),(t-.5)*2.);}
    vec3 land(vec2 p,float t){
      vec2 c[${COUNT}]=${list(
        "vec2",
        layout.islands.map((i) => `vec2(${i.x.toFixed(3)},${i.y.toFixed(3)})`),
      )};
      float r[${COUNT}]=${list(
        "float",
        layout.islands.map((i) => i.r.toFixed(3)),
      )};
      vec3 lo[${COUNT}]=${list(
        "vec3",
        projects.map((p) => vec3(p.island[0])),
      )};
      vec3 hi[${COUNT}]=${list(
        "vec3",
        projects.map((p) => vec3(p.island[1])),
      )};
      float b=9.;int k=0;for(int i=0;i<${COUNT};i++){float d=length(p-c[i])/r[i];if(d<b){b=d;k=i;}}
      vec3 q=mix(lo[k],hi[k],pow(t,.8));
      if(focus>=0.&&float(k)!=focus)q=mix(q,vec3(.10,.17,.72)*(.6+t),.72);
      // after dark each island glows from its summit
      if(night>.5)q*=mix(.22,1.18,pow(t,.75));
      return q;}
    void main(){
      vec2 p0=uv*vec2(asp,1.)/zoom+cam;vec3 col=vec3(0.);float left=1.;vec2 L=normalize(vec2(-.7,.8));
      for(int i=int(N)-1;i>=0;i--){
        float f=float(i);vec2 p=p0-tilt*(f-SEA)*.0045;float h=H(p);
        float w=max(fwidth(h),.002);float cov=i==0?1.:clamp((h-f)/w+.5,0.,1.);
        if(cov*left<.003)continue;
        // two shadows from the sheet above: one tight, one wide
        float s1=smoothstep(-.12,.2,H(p+L*.0055)-f-1.),s2=smoothstep(-.9,.7,H(p+L*.021)-f-1.);
        vec3 c=f<SEA?sea(f/SEA):land(p,(f-SEA)/(N-SEA-1.));
        c*=.94+.12*(noise(p*vec2(620.,560.)+f*7.)*.6+noise(p*vec2(90.,1300.)+f*3.)*.4);
        c*=1.-.42*s1*(f<SEA?.8:1.);c*=1.-.40*s2;
        // the cut edge of each sheet catches the light
        vec2 g=vec2(H(p+vec2(.004,0.))-h,H(p+vec2(0.,.004))-h);float edge=1.-smoothstep(0.,2.6*w+.02,h-f);
        c+=edge*step(.5,f)*max(dot(normalize(g+1e-5),-L),0.)*(f<SEA?.10:.24);
        col+=left*cov*c;left*=1.-cov;
      }
      col*=1.+.10*dot(uv,L);col*=mix(.62,1.,rise);o=vec4(col,1.);}`,
  );
  let filled = false;
  let was = "";
  return {
    setRelief({ w, h, heights }: Relief) {
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.R16F,
        w,
        h,
        0,
        gl.RED,
        gl.FLOAT,
        heights,
      );
      for (const [k, v] of [
        [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
        [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
        // Mirrored, so the sea carries on past the edge of the map
        [gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT],
        [gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT],
      ])
        gl.texParameteri(gl.TEXTURE_2D, k, v);
      filled = true;
      was = "";
    },
    /** Only repaints when something changed. False while there is nothing to show yet. */
    draw(s: View) {
      if (!filled || !ready()) return false;
      const density =
        Math.min(devicePixelRatio || 1, 1.5) * Math.max(0.7, s.sharp);
      const key = [
        s.w,
        s.h,
        density,
        s.x,
        s.y,
        s.zoom,
        s.tiltX,
        s.tiltY,
        s.rise,
        s.focus,
        s.night,
      ]
        .map((v) => v.toFixed(4))
        .join();
      if (key === was) return true;
      was = key;
      const [w, h] = fit(gl, s, density);
      gl.uniform2f(u("cam"), s.x, s.y);
      gl.uniform2f(u("tilt"), s.tiltX, s.tiltY);
      gl.uniform2f(u("bnd"), ...layout.bounds);
      gl.uniform1f(u("zoom"), s.zoom);
      gl.uniform1f(u("asp"), w / h);
      gl.uniform1f(u("rise"), s.rise);
      gl.uniform1f(u("focus"), s.focus);
      gl.uniform1f(u("night"), s.night);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      return true;
    },
  };
}

export type Scatter = View & {
  t: number;
  count: number;
  size: number;
  /** 0 = scattered, 1 = landed on the islands */
  sort: number;
  /** false draws one call per scrap, true draws them all in one */
  batched: boolean;
  mouseX: number;
  mouseY: number;
  hole: [number, number];
  holeSize: [number, number];
};

/** Loose paper. The picture is the same either way; only the number of draw calls differs. */
export function createPaper(canvas: HTMLCanvasElement, max: number) {
  const gl = canvas.getContext("webgl2", {
    antialias: false,
    premultipliedAlpha: true,
  });
  if (!gl) return null;
  const { u, ready } = createProgram(
    gl,
    `layout(location=0) in vec4 a;layout(location=1) in vec4 b;
    uniform float t,asp,zoom,size,sort,night;uniform vec2 cam,mouse,hole,holeR;
    out vec2 q;out vec3 tint;flat out float shape;out float lit,fade,lift;flat out vec2 spin;
    void main(){
      vec3 pal[7]=vec3[7](${["#1f35ff", "#ffc72e", "#ff4b1f", "#c8102e", "#f7b6cf", "#13785a", "#ffffff"].map(vec3).join()});
      vec2 v=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;
      float s1=fract(a.z*17.3),s2=fract(a.w*31.7);
      vec2 h=(a.xy*2.-1.)*vec2(asp,1.)*1.08;h+=vec2(sin(t*.22+a.z*40.),cos(t*.19+a.w*40.))*.018;
      // keep a rectangular clearing behind the words
      vec2 e=(h-hole)/holeR;vec2 e4=e*e*e*e;float d=pow(dot(e4*e4,vec2(1.)),.125);
      if(d<1.3)h=hole+e/max(d,.001)*holeR*(1.+.3*pow(d/1.3,1.8));
      vec2 m=h-mouse;float md=length(m);float push=exp(-md*md*26.);h+=m/max(md,.001)*push*.17;
      float k=smoothstep(a.z*.55,a.z*.55+.45,sort);
      vec2 c=mix(h,(b.xy-cam)*zoom,k);c+=vec2(sin(k*3.1416)*(s1-.5),sin(k*3.1416)*(.25+s2*.3))*.55;
      lift=.35+s2*.65+push*2.2+sin(k*3.1416)*4.;
      float ang=a.w*6.283+(s1-.5)*t*.12+push*2.+k*5.;float tl=.72+.28*sin(a.z*50.+t*(.25+s1*.4)+push*3.);
      lit=.80+.24*tl+(s2-.5)*.12;spin=vec2(cos(ang),sin(ang));shape=floor(a.w*3.999);
      tint=pal[int(fract(a.z*91.7)*6.999)]*mix(1.,.62,night);
      fade=1.-smoothstep(.82,1.,k);
      float r=size*(.62+a.z*.85)*(1.+lift*.05)*mix(1.,.3,k);
      q=v*1.75;vec2 o=q*r;o.y*=mix(tl,1.,.35);gl_Position=vec4((c.x+o.x)/asp,c.y+o.y,0.,1.);}`,
    `in vec2 q;in vec3 tint;flat in float shape;in float lit,fade,lift;flat in vec2 spin;out vec4 o;
    float box(vec2 p,vec2 b){vec2 d=abs(p)-b;return length(max(d,0.))+min(max(d.x,d.y),0.);}
    float sd(vec2 p){p=mat2(spin.x,-spin.y,spin.y,spin.x)*p;
      if(shape<1.)return length(p)-.82;if(shape<2.)return box(p,vec2(.8,.68));
      if(shape<3.)return max(dot(p,vec2(.707)),max(-p.x-.62,-p.y-.62))-.12;
      return max(length(p+vec2(0.,.4))-1.,-p.y-.4);}
    float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
    void main(){float d=sd(q),w=fwidth(d);float a=clamp(.5-d/w,0.,1.);
      vec2 off=vec2(.20,-.24)*min(lift,1.6);float sh=(1.-smoothstep(-.12,.10+.30*min(lift,1.6),sd(q-off)))*.42;
      vec3 c=tint*lit;c*=1.+.12*dot(q,vec2(-.35,.45));c+=.10*smoothstep(-3.*w,-w,d)*max(dot(normalize(q+1e-4),vec2(-.65,.76)),0.);c*=.96+.08*h(floor(gl_FragCoord.xy));
      float A=a+sh*(1.-a);if(A<.004)discard;o=vec4(c*a,A)*fade;}`,
  );
  const place = new Float32Array(max * 4);
  for (let i = 0; i < place.length; i++) place[i] = Math.random();
  let land = new Float32Array(max * 4);

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const together = gl.createVertexArray();
  gl.bindVertexArray(together);
  const buffers = [place, land].map((data, i) => {
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 0, 0);
    gl.vertexAttribDivisor(i, 1);
    return buffer;
  });
  const oneByOne = gl.createVertexArray();

  return {
    setLandings(data: Float32Array) {
      land = data as Float32Array<ArrayBuffer>;
      gl.bindBuffer(gl.ARRAY_BUFFER, buffers[1]);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    },
    draw(s: Scatter) {
      if (!ready()) return;
      const [w, h] = fit(
        gl,
        s,
        Math.min(devicePixelRatio || 1, 1.75) * s.sharp,
      );
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      if (s.sort >= 1) return;
      for (const name of ["t", "zoom", "size", "sort", "night"] as const)
        gl.uniform1f(u(name), s[name]);
      gl.uniform1f(u("asp"), w / h);
      gl.uniform2f(u("cam"), s.x, s.y);
      gl.uniform2f(u("mouse"), s.mouseX, s.mouseY);
      gl.uniform2f(u("hole"), ...s.hole);
      gl.uniform2f(u("holeR"), ...s.holeSize);
      if (s.batched) {
        gl.bindVertexArray(together);
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, s.count);
        return;
      }
      gl.bindVertexArray(oneByOne);
      for (let i = 0; i < s.count * 4; i += 4) {
        gl.vertexAttrib4f(
          0,
          place[i],
          place[i + 1],
          place[i + 2],
          place[i + 3],
        );
        gl.vertexAttrib4f(1, land[i], land[i + 1], land[i + 2], 0);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
    },
  };
}
