"use client";

import Image, { getImageProps } from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { ChevronDown, Play } from "lucide-react";
import Reveal from "@/components/Reveal";
import VideoLightbox, { type LightboxLabels } from "./VideoLightbox";
import type { PlayerItem } from "@/lib/work";

type Labels = LightboxLabels & { play: string; showAll: string };

type Props = {
  items: PlayerItem[];
  /** Cards shown before "show all" */
  initial: number;
  labels: Labels;
};

const POSTER_SIZES = "(min-width: 1280px) 290px, (min-width: 1024px) 23vw, (min-width: 640px) 31vw, 46vw";

const savesData = () => Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);

/** Hover previews are for mouse users on a normal connection who have not asked for less motion. */
function canPreview(): boolean {
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches && !savesData();
}

function VideoCard({
  item,
  playLabel,
  onOpen,
  frameRef,
}: {
  item: PlayerItem;
  playLabel: string;
  onOpen: () => void;
  frameRef: (el: HTMLElement | null) => void;
}) {
  const [preview, setPreview] = useState(false);
  const [playing, setPlaying] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  const enter = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse" || !canPreview()) return;
    // A short wait so sweeping the pointer across the grid does not start eight downloads
    timer.current = window.setTimeout(() => setPreview(true), 160);
  };
  const leave = () => {
    window.clearTimeout(timer.current);
    setPreview(false);
    setPlaying(false);
  };

  return (
    <button
      type="button"
      className="work-video"
      onClick={() => {
        leave();
        onOpen();
      }}
      onPointerEnter={enter}
      onPointerLeave={leave}
      aria-label={`${playLabel}: ${item.title} — ${item.kind} (${item.time})`}
    >
      <span ref={frameRef} className="work-video-frame">
        <Image
          src={item.poster}
          alt=""
          width={720}
          height={1280}
          sizes={POSTER_SIZES}
          className="work-video-poster"
        />
        {preview && (
          <video
            className="work-video-preview"
            data-on={playing}
            src={item.src}
            muted
            loop
            autoPlay
            playsInline
            preload="auto"
            tabIndex={-1}
            aria-hidden="true"
            onPlaying={() => setPlaying(true)}
          />
        )}
        <span className="work-video-play" aria-hidden="true">
          <Play size={18} fill="currentColor" strokeWidth={0} />
        </span>
        {/* dir sits on the inner span: on the positioned one it would flip which corner "inline-end" means */}
        <span className="work-video-time">
          <span dir="ltr">{item.time}</span>
        </span>
      </span>
      <span className="work-video-name">{item.title}</span>
      <span className="work-video-kind">{item.kind}</span>
    </button>
  );
}

/** Grid of portrait ad videos. A card previews on hover and opens the player on click. */
export default function WorkVideos({ items, initial, labels }: Props) {
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const frames = useRef<(HTMLElement | null)[]>([]);

  const moreRef = useRef<HTMLButtonElement | null>(null);

  const shown = expanded ? items : items.slice(0, initial);
  const originOf = useCallback((i: number) => frames.current[i] ?? null, []);
  const close = useCallback(() => setOpen(null), []);

  // Fetch the posters behind "show all" once the button is near the screen, so the new cards arrive with their pictures
  useEffect(() => {
    const button = moreRef.current;
    if (!button || expanded || savesData() || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        io.disconnect();
        for (const item of items.slice(initial)) {
          const { props } = getImageProps({ src: item.poster, alt: "", width: 720, height: 1280, sizes: POSTER_SIZES });
          const img = new window.Image();
          // sizes before srcset, or the browser picks a candidate for the wrong width first
          if (props.sizes) img.sizes = props.sizes;
          if (props.srcSet) img.srcset = props.srcSet;
          img.src = props.src;
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(button);
    return () => io.disconnect();
  }, [expanded, initial, items]);

  return (
    <>
      <div className="grid grid-cols-2 gap-x-3.5 gap-y-6 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-9 lg:grid-cols-4">
        {shown.map((item, i) =>
          i < initial ? (
            <Reveal key={item.id} delay={(i % 4) * 70}>
              <VideoCard item={item} playLabel={labels.play} onOpen={() => setOpen(i)} frameRef={(el) => void (frames.current[i] = el)} />
            </Reveal>
          ) : (
            // Cards uncovered by "show all" come in as one short cascade
            <div key={item.id} className="work-in" style={{ "--i": i - initial } as CSSProperties}>
              <VideoCard item={item} playLabel={labels.play} onOpen={() => setOpen(i)} frameRef={(el) => void (frames.current[i] = el)} />
            </div>
          ),
        )}
      </div>

      {!expanded && items.length > initial && (
        <Reveal className="mt-11 flex justify-center">
          <button ref={moreRef} type="button" className="btn-secondary group" onClick={() => setExpanded(true)} aria-expanded={false}>
            {labels.showAll}
            <ChevronDown size={16} className="transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
          </button>
        </Reveal>
      )}

      <VideoLightbox items={shown} index={open} originOf={originOf} onIndex={setOpen} onClose={close} labels={labels} />
    </>
  );
}
