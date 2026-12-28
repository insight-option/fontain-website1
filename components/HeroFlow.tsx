"use client";

import { useEffect, useRef } from "react";

/**
 * Hero backgrounds, each drawn by one small fragment shader on deep navy. No library.
 *  - "ribbons" (home): ribbons of fine light lines that twist and drift, "growth that flows"
 *  - "orbits" (services): rings that leave the showpiece and travel outwards, each with a moon
 *  - "pulse" (contact): a field of dots that swell as a signal from the showpiece passes over them
 * The canvas sits on a CSS gradient of the same colours, so a browser without WebGL still gets a
 * finished hero. It pauses off screen and in a hidden tab, and draws a single still frame when the
 * visitor asks for reduced motion.
 */

const VERT = "attribute vec2 a;void main(){gl_Position=vec4(a,0.0,1.0);}";

const HEAD = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPtr;
uniform float uIn;
uniform float uRtl;
uniform float uTall;
/* Centre of the showpiece inside the canvas (0 to 1, y down) and its radius (canvas height = 2) */
uniform vec2 uFocus;
uniform float uFocusR;

const vec3 NAVY0 = vec3(0.016, 0.043, 0.090);
const vec3 NAVY1 = vec3(0.043, 0.114, 0.200);
const vec3 TEAL = vec3(0.000, 0.722, 0.663);
const vec3 CYAN = vec3(0.000, 0.831, 1.000);
const vec3 BLUE = vec3(0.114, 0.486, 0.949);

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
`;

const RIBBONS = `

/* One ribbon: n parallel lines around a wandering centre line. Its width follows cos(twist), so
   it turns over like a strip of silk; where it turns the lines bunch up into a bright fold. */
vec3 ribbon(vec2 p, float t, float seed, float n, float W, float px, float gain) {
  float x = p.x;
  float c = 0.20 * sin(x * 0.85 + t * 0.19 + seed) + 0.09 * sin(x * 1.9 - t * 0.15 + seed * 2.3) + 0.035 * sin(x * 4.1 + t * 0.31 + seed * 1.3);
  float th = x * 1.05 + t * 0.23 + seed * 1.7 + 0.7 * sin(x * 0.6 - t * 0.11 + seed);
  float face = cos(th);
  float w = W * (0.16 + 0.84 * abs(face));
  float u = (p.y - c) / w;
  float au = abs(u);
  float inside = 1.0 - smoothstep(0.955, 1.0, au);
  float cell = (u * 0.5 + 0.5) * n;
  float d = abs(fract(cell) - 0.5);
  float spacing = (2.0 * w / n) / px;
  float line = 1.0 - smoothstep(0.0, 1.15, d * spacing);
  /* Lines closer than a few pixels would shimmer: blend into their average coverage instead */
  line = mix(clamp(1.3 / spacing, 0.0, 1.0), line, smoothstep(2.2, 4.5, spacing));
  float rim = 0.5 + 0.5 * pow(au, 3.0);
  float lit = mix(0.34, 1.0, smoothstep(-0.25, 0.6, face));
  vec3 tint = mix(BLUE, mix(TEAL, CYAN, 0.5 + 0.5 * sin(x * 0.9 + seed * 2.0 + t * 0.1)), smoothstep(-0.6, 0.5, face));
  float sheen = inside * (1.0 - au) * 0.045;
  return tint * (line * inside * rim * lit + sheen) * gain;
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  float aspect = uRes.x / uRes.y;
  vec2 p = (frag - 0.5 * uRes) / uRes.y * 2.0;
  p.x *= uRtl;
  float t = uTime;
  float px = 2.0 / uRes.y;

  vec3 col = mix(NAVY0, NAVY1, smoothstep(-1.1, 1.3, p.y * 0.7 + p.x * 0.22));
  col += TEAL * 0.085 * exp(-length((p - vec2(aspect * 0.62, 0.55)) * vec2(0.62, 1.05)) * 1.5);
  col += BLUE * 0.075 * exp(-length((p - vec2(-aspect * 0.7, -0.8)) * vec2(0.55, 1.0)) * 1.4);

  /* The pointer bends the current a little where it is */
  vec2 m = vec2((uPtr.x * 2.0 - 1.0) * aspect * uRtl, 1.0 - uPtr.y * 2.0);
  float dx = (p.x - m.x) * 0.8;
  float near = exp(-dx * dx);
  vec2 q = p;
  q.y += (m.y - p.y) * 0.07 * near;

  /* Tilt the scene so the ribbons climb towards the far side */
  float a = mix(-0.34, -0.9, uTall);
  mat2 R = mat2(cos(a), -sin(a), sin(a), cos(a));
  q = R * q;

  float grow = uIn * uIn * (3.0 - 2.0 * uIn);
  float W = mix(0.35, 1.0, grow);
  vec3 r = vec3(0.0);
  r += ribbon(q * vec2(0.5, 0.82) + vec2(-0.35, 0.50), t * 0.8, 7.7, 64.0, 0.50 * W, px * 0.82, 0.55);
  r += ribbon(q * vec2(0.62, 1.0) + vec2(0.0, 0.12), t, 1.3, 46.0, 0.42 * W, px, 1.0);
  r += ribbon(q * vec2(0.86, 1.28) + vec2(0.7, -0.42), t * 1.15, 4.1, 30.0, 0.30 * W, px * 1.28, 0.8);

  /* Calmer behind the text, full strength on the far side (below the text on a tall screen) */
  float wide = mix(0.20, 1.0, smoothstep(-0.95, 0.75, p.x));
  float tall = mix(0.16, 0.9, smoothstep(-0.3, -1.0, p.y));
  col += r * mix(wide, tall, uTall) * grow;

  col += CYAN * 0.035 * exp(-dot(p - m, p - m) * 2.6);
  col += (hash(frag + floor(t * 24.0) * 17.0) - 0.5) * 0.026;
  gl_FragColor = vec4(col, 1.0);
}
`;

const ORBITS = `
void main() {
  vec2 frag = gl_FragCoord.xy;
  float aspect = uRes.x / uRes.y;
  vec2 p = (frag - 0.5 * uRes) / uRes.y * 2.0;
  float t = uTime;
  float px = 2.0 / uRes.y;
  vec2 c = vec2((uFocus.x * 2.0 - 1.0) * aspect, 1.0 - uFocus.y * 2.0);
  vec2 m = vec2((uPtr.x * 2.0 - 1.0) * aspect, 1.0 - uPtr.y * 2.0);

  vec2 d = p - c;
  float r = length(d);
  float ang = atan(d.y, d.x);
  vec3 col = mix(NAVY0, NAVY1, smoothstep(-1.2, 1.3, p.y * 0.6 + 0.25));
  col += TEAL * 0.11 * exp(-r * 1.2);
  col += BLUE * 0.06 * exp(-length(p - vec2(-c.x, -0.95)) * 1.2);

  float grow = uIn * uIn * (3.0 - 2.0 * uIn);
  /* Rings are born at the edge of the showpiece and move away from it. idx stays with a ring for
     its whole life, so each one keeps its own colour, direction and moon. */
  float R0 = uFocusR * 1.05;
  float gap = 0.15;
  float drift = t * 0.05;
  float k = (r - R0) / gap - drift;
  float idx = floor(k);
  float h = hash(vec2(idx, 7.0));
  float line = 1.0 - smoothstep(0.0, 1.5, abs(fract(k) - 0.5) * gap / px);
  float turn = (h > 0.5 ? 1.0 : -1.0) * t * (0.22 + 0.3 * h) - h * 6.2832;
  float arc = pow(0.5 + 0.5 * cos(ang - turn), 3.0);
  /* On a tall screen the copy sits right above the showpiece: the rings die out before they reach it */
  float fade = exp(-(r - R0) * mix(0.8, 2.3, uTall)) * smoothstep(R0 - 0.01, R0 + 0.05, r);
  vec3 tint = mix(BLUE, CYAN, h);
  col += tint * line * fade * (0.34 + 1.5 * arc) * grow;

  float rr = R0 + gap * (idx + 0.5 + drift);
  vec2 moon = p - (c + rr * vec2(cos(turn), sin(turn)));
  float md = dot(moon, moon);
  col += mix(tint, vec3(1.0), 0.6) * (exp(-md / (px * px * 14.0)) + 0.45 * exp(-md * 1500.0)) * fade * 1.7 * grow;

  col += CYAN * 0.03 * exp(-dot(p - m, p - m) * 2.4);
  col += (hash(frag + floor(t * 24.0) * 17.0) - 0.5) * 0.024;
  gl_FragColor = vec4(col, 1.0);
}
`;

const PULSE = `
void main() {
  vec2 frag = gl_FragCoord.xy;
  float aspect = uRes.x / uRes.y;
  vec2 p = (frag - 0.5 * uRes) / uRes.y * 2.0;
  float t = uTime;
  vec2 c = vec2((uFocus.x * 2.0 - 1.0) * aspect, 1.0 - uFocus.y * 2.0);
  vec2 m = vec2((uPtr.x * 2.0 - 1.0) * aspect, 1.0 - uPtr.y * 2.0);

  vec3 col = mix(NAVY0, NAVY1, smoothstep(-1.2, 1.3, p.y * 0.6 + 0.2));
  col += TEAL * 0.08 * exp(-length(p - c) * 1.1);
  col += BLUE * 0.05 * exp(-length(p - vec2(-c.x, -0.95)) * 1.2);

  float grow = uIn * uIn * (3.0 - 2.0 * uIn);
  const float DENS = 15.0;
  vec2 g = p * DENS;
  vec2 id = floor(g);
  vec2 cell = (id + 0.5) / DENS;
  vec2 dv = cell - c;
  float r = length(dv);

  /* Three signals leave the showpiece one after the other and die out as they travel */
  float wave = 0.0;
  for (int i = 0; i < 3; i++) {
    float ph = fract(t * 0.15 + float(i) / 3.0);
    float x = (r - (uFocusR * 0.55 + ph * 3.5)) * 4.4;
    wave += (1.0 - ph) * exp(-x * x);
  }
  wave = clamp(wave, 0.0, 1.0);
  vec2 dm = cell - m;
  float e = clamp(wave + 0.7 * exp(-dot(dm, dm) * 5.0), 0.0, 1.0);

  /* A dot swells and is pushed outwards while a signal passes over it */
  vec2 f = fract(g) - 0.5 - normalize(dv + vec2(0.0001)) * wave * 0.15;
  float rad = mix(0.045, 0.155, e);
  float aa = DENS * (2.0 / uRes.y) * 0.9;
  float dotm = 1.0 - smoothstep(rad - aa, rad + aa, length(f));
  float twinkle = 0.75 + 0.25 * sin(t * 0.9 + hash(id) * 6.2832);
  float calm = mix(1.0, 0.4, smoothstep(0.7, 3.0, r));
  /* On a tall screen the copy is above the card: keep the dots quiet there */
  calm *= mix(1.0, 0.22, uTall * smoothstep(c.y + uFocusR * 0.7, c.y + uFocusR * 0.7 + 0.45, cell.y));
  col += mix(BLUE, CYAN, e) * dotm * (0.14 * twinkle + 0.95 * e) * calm * grow;

  col += CYAN * 0.03 * exp(-dot(p - m, p - m) * 2.4);
  col += (hash(frag + floor(t * 24.0) * 17.0) - 0.5) * 0.024;
  gl_FragColor = vec4(col, 1.0);
}
`;

const SCENES = { ribbons: RIBBONS, orbits: ORBITS, pulse: PULSE };
export type FlowScene = keyof typeof SCENES;

type Props = {
  rtl: boolean;
  scene?: FlowScene;
  /** CSS selector of the showpiece inside the same hero: "orbits" and "pulse" are drawn around it */
  focus?: string;
};

export default function HeroFlow({ rtl, scene = "ribbons", focus }: Props) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, HEAD + SCENES[scene]);
    const prog = gl.createProgram();
    if (!vs || !fs || !prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = (name: string) => gl.getUniformLocation(prog, name);
    const uRes = u("uRes"), uTime = u("uTime"), uPtr = u("uPtr"), uIn = u("uIn"), uRtl = u("uRtl"), uTall = u("uTall");
    const uFocus = u("uFocus"), uFocusR = u("uFocusR");
    gl.uniform1f(uRtl, rtl ? -1 : 1);
    gl.uniform2f(uFocus, rtl ? 0.25 : 0.75, 0.5);
    gl.uniform1f(uFocusR, 0.7);
    const target = focus ? canvas.parentElement?.querySelector<HTMLElement>(focus) ?? null : null;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ptr = { x: 0.72, y: 0.4, tx: 0.72, ty: 0.4 };
    if (rtl) ptr.x = ptr.tx = 0.28;
    let raf = 0;
    let onScreen = true;
    let lost = false;
    const t0 = performance.now();

    const size = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, r.width < 700 ? 1.25 : 1.5);
      const w = Math.max(2, Math.round(r.width * dpr));
      const h = Math.max(2, Math.round(r.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.uniform2f(uRes, w, h);
      gl.uniform1f(uTall, r.width < r.height * 1.15 ? 1 : 0);
      if (target && r.width > 0 && r.height > 0) {
        /* offsetWidth, not the rect: the showpiece scales in and may be leaning, its box does not */
        const f = target.getBoundingClientRect();
        gl.uniform2f(uFocus, (f.left + f.width / 2 - r.left) / r.width, (f.top + f.height / 2 - r.top) / r.height);
        gl.uniform1f(uFocusR, target.offsetWidth / r.height);
      }
    };

    const draw = (now: number) => {
      const t = (now - t0) / 1000;
      ptr.x += (ptr.tx - ptr.x) * 0.045;
      ptr.y += (ptr.ty - ptr.y) * 0.045;
      /* 40s in from the start so the first frame already shows ribbons mid-turn, not a flat sheet */
      gl.uniform1f(uTime, still ? 40 : 40 + t);
      gl.uniform1f(uIn, still ? 1 : Math.min(1, t / 1.5));
      gl.uniform2f(uPtr, ptr.x, ptr.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const frame = (now: number) => {
      raf = 0;
      if (lost || !onScreen || document.hidden) return;
      draw(now);
      raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (still) {
        size();
        draw(performance.now());
      } else if (!raf) raf = requestAnimationFrame(frame);
    };

    const ro = new ResizeObserver(() => {
      size();
      if (still) draw(performance.now());
    });
    ro.observe(canvas);
    if (target) ro.observe(target);
    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) kick();
    });
    io.observe(canvas);

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      if (e.clientY > r.bottom + 80) return;
      ptr.tx = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      ptr.ty = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    };
    const onVis = () => {
      if (!document.hidden) kick();
    };
    const onLost = (e: Event) => {
      e.preventDefault();
      lost = true;
      canvas.classList.remove("is-live");
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    canvas.addEventListener("webglcontextlost", onLost);

    size();
    kick();
    canvas.classList.add("is-live");

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
      canvas.removeEventListener("webglcontextlost", onLost);
    };
  }, [rtl, scene, focus]);

  return <canvas ref={ref} className="hero-flow" aria-hidden="true" />;
}
