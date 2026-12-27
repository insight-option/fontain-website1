"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import VideoLightbox, { type LightboxLabels } from "./VideoLightbox";
import type { PlayerItem } from "@/lib/work";

type Props = {
  eyebrow: string;
  title: string;
  text: string;
  /** The main explainer, shown in the phone-shaped frame */
  feature: PlayerItem;
  /** Short silent loop of the explainer that plays inside the frame while it is on screen */
  loopSrc: string;
  /** Shorter explainers listed under the copy */
  rows: PlayerItem[];
  /** Shown on rows when their voice-over is not in the page language */
  audioTag?: string;
  appUrl: string;
  workHref: string;
  labels: LightboxLabels & { play: string; openApp: string; allWork: string };
};

/** Home-page block that explains the Any Business app with videos. */
export default function AppVideos({ eyebrow, title, text, feature, loopSrc, rows, audioTag, appUrl, workHref, labels }: Props) {
  const [open, setOpen] = useState<number | null>(null);
  const [loopOn, setLoopOn] = useState(false);
  const origins = useRef<(HTMLElement | null)[]>([]);
  const loopRef = useRef<HTMLVideoElement | null>(null);

  const items = [feature, ...rows];
  const originOf = useCallback((i: number) => origins.current[i] ?? null, []);
  const close = useCallback(() => setOpen(null), []);

  // Play the silent loop only while the frame is on screen and the player is closed
  useEffect(() => {
    const video = loopRef.current;
    const frame = origins.current[0];
    if (!video || !frame || typeof IntersectionObserver === "undefined") return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (open !== null) {
      video.pause();
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.5 },
    );
    io.observe(frame);
    return () => io.disconnect();
  }, [open]);

  return (
    <div className="work-appx">
      <div className="work-appx-copy">
        <div className="work-appx-head">
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">{title}</h2>
          <p className="mt-4 max-w-[30rem] text-pretty text-base text-muted sm:text-lg">{text}</p>
        </div>

        <ul className="work-rows">
          {rows.map((row, i) => (
            <li key={row.id}>
              <button type="button" className="work-row" onClick={() => setOpen(i + 1)} aria-label={`${labels.play}: ${row.title} (${row.time})`}>
                <span ref={(el) => void (origins.current[i + 1] = el)} className="work-row-thumb">
                  <Image src={row.poster} alt="" width={720} height={1280} sizes="56px" />
                </span>
                <span className="work-row-text">
                  <b>{row.title}</b>
                  <small>
                    <span dir="ltr">{row.time}</span>
                    {audioTag && <i>{audioTag}</i>}
                  </small>
                </span>
                <span className="work-row-play" aria-hidden="true">
                  <Play size={15} fill="currentColor" strokeWidth={0} />
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className="work-appx-cta">
          <a href={appUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
            {labels.openApp}
            <ArrowUpRight size={16} className="rtl:-scale-x-100" aria-hidden="true" />
          </a>
          <Link href={workHref} className="btn-secondary">
            {labels.allWork}
          </Link>
        </div>
      </div>

      <button type="button" className="work-feature" onClick={() => setOpen(0)} aria-label={`${labels.play}: ${feature.title} (${feature.time})`}>
        <span ref={(el) => void (origins.current[0] = el)} className="work-feature-frame">
          <Image src={feature.poster} alt="" width={720} height={1280} sizes="(min-width: 1024px) 312px, 248px" className="work-video-poster" />
          <video
            ref={loopRef}
            className="work-video-preview"
            data-on={loopOn}
            src={loopSrc}
            muted
            loop
            playsInline
            preload="none"
            tabIndex={-1}
            aria-hidden="true"
            onPlaying={() => setLoopOn(true)}
          />
          <span className="work-video-play work-feature-play" aria-hidden="true">
            <Play size={28} fill="currentColor" strokeWidth={0} />
          </span>
          <span className="work-video-time">
            <span dir="ltr">{feature.time}</span>
          </span>
          <span className="work-feature-tag">{feature.title}</span>
        </span>
      </button>

      <VideoLightbox items={items} index={open} originOf={originOf} onIndex={setOpen} onClose={close} labels={labels} />
    </div>
  );
}
