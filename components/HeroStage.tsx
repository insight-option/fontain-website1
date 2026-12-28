"use client";

import { useEffect, useRef } from "react";

type Props = {
  /** Silent loop of clips from our own video work */
  reel: string;
  poster: string;
  /** Tall screenshot of a site we built, and the address shown in the browser bar */
  site: string;
  host: string;
};

/**
 * The hero's showpiece: a phone playing clips from our videos in front of a browser window
 * scrolling a site we built. Both are real work, not mock-ups. The pair leans a few degrees
 * towards the pointer; all the rest of the motion is CSS (see "Home hero" in globals.css).
 */
export default function HeroStage({ reel, poster, site, host }: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  const video = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    const hero = el?.closest("section");
    if (!el || !hero) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) {
      video.current?.pause();
      return;
    }
    // Autoplay can be refused (data saver, low power): the poster stays, which is fine
    video.current?.play().catch(() => {});
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let raf = 0;
    let x = 0, y = 0, tx = 0, ty = 0;
    const tick = () => {
      x += (tx - x) * 0.07;
      y += (ty - y) * 0.07;
      el.style.setProperty("--tx", x.toFixed(4));
      el.style.setProperty("--ty", y.toFixed(4));
      raf = Math.abs(tx - x) > 0.002 || Math.abs(ty - y) > 0.002 ? requestAnimationFrame(tick) : 0;
    };
    const go = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      const r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      go();
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
      go();
    };
    hero.addEventListener("pointermove", onMove, { passive: true });
    hero.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={ref} className="hero-stage" aria-hidden="true">
      <div className="hero-stage-tilt">
        <div className="hero-card hero-browser">
          <div className="hero-browser-in">
            <div className="hero-browser-bar">
              <i />
              <i />
              <i />
              <span>{host}</span>
            </div>
            <div className="hero-browser-view">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={site} alt="" width={1200} height={2400} decoding="async" />
            </div>
          </div>
        </div>
        <div className="hero-card hero-phone">
          <div className="hero-phone-in">
            <video ref={video} src={reel} poster={poster} muted loop playsInline autoPlay preload="metadata" tabIndex={-1} />
          </div>
        </div>
      </div>
    </div>
  );
}
