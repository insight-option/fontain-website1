"use client";

import { useEffect, useRef } from "react";

/**
 * Home hero background: ribbons of fine light lines that twist and drift across deep navy, drawn
 * by one small fragment shader ("growth that flows"). No library. It sits on a CSS gradient of the
 * same colours, so a browser without WebGL still gets a finished hero. It pauses off screen and in
 * a hidden tab, and draws a single still frame when the visitor asks for reduced motion.
 */

const VERT = "attribute vec2 a;void main(){gl_Position=vec4(a,0.0,1.0);}";

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPtr;
uniform float uIn;
uniform float uRtl;
uniform float uTall;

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
  float near = exp(-pow((p.x - m.x) * 0.8, 2.0));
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

export default function HeroFlow({ rtl }: { rtl: boolean }) {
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
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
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
    gl.uniform1f(uRtl, rtl ? -1 : 1);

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
  }, [rtl]);

  return <canvas ref={ref} className="hero-flow" aria-hidden="true" />;
}
