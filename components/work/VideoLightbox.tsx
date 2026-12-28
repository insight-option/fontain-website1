"use client";

import { useCallback, useEffect, useRef, type CSSProperties, type KeyboardEvent, type MouseEvent } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { PlayerItem } from "@/lib/work";

export type LightboxLabels = { close: string; next: string; previous: string };

type Props = {
  items: PlayerItem[];
  /** Index of the open video, or null when the player is closed */
  index: number | null;
  /** Element the player grows from and shrinks back to (the card's poster) */
  originOf: (index: number) => HTMLElement | null;
  onIndex: (index: number) => void;
  onClose: () => void;
  labels: LightboxLabels;
};

const EASE_OUT = "cubic-bezier(0.16, 1, 0.3, 1)";
const EASE_IN = "cubic-bezier(0.3, 0, 1, 1)";

const SCROLL_KEYS = new Set(["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"]);

export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Keeps the page still behind the player and returns the undo. Where the scrollbar takes up width
 * (desktop with a mouse) hiding it would shift the whole page sideways, so there the bar stays
 * and the dialog swallows the wheel and the scroll keys instead.
 */
export function lockScroll(): () => void {
  const root = document.documentElement;
  if (window.innerWidth > root.clientWidth) return () => {};
  root.style.overflow = "hidden";
  return () => {
    root.style.overflow = "";
  };
}

/** Transform that lays `stage` over `origin`, or null when the origin is missing or off screen. */
export function overOrigin(stage: HTMLElement, origin: HTMLElement | null): { transform: string; scale: number } | null {
  if (!origin) return null;
  const a = origin.getBoundingClientRect();
  const b = stage.getBoundingClientRect();
  if (!a.width || !b.width || a.bottom < 0 || a.top > window.innerHeight) return null;
  const scale = a.width / b.width;
  const dx = a.left + a.width / 2 - (b.left + b.width / 2);
  const dy = a.top + a.height / 2 - (b.top + b.height / 2);
  return { transform: `translate(${dx}px, ${dy}px) scale(${scale})`, scale };
}

/**
 * Full-screen video player in a native <dialog> (focus trap, Esc and the top layer come for free).
 * It opens by growing out of the card that was pressed and closes by shrinking back into it.
 */
export default function VideoLightbox({ items, index, originOf, onIndex, onClose, labels }: Props) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const closing = useRef(false);
  const unlock = useRef<(() => void) | null>(null);
  /** -1 / +1 while stepping between videos, 0 when the player has just opened */
  const step = useRef(0);

  // Open
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || index === null || dialog.open) return;
    step.current = 0;
    dialog.showModal();
    unlock.current = lockScroll();
    const stage = stageRef.current;
    if (!stage || prefersReducedMotion()) return;
    const from = overOrigin(stage, originOf(index));
    stage.animate(
      from
        ? [
            { transform: from.transform, borderRadius: `${24 / from.scale}px`, opacity: 0.5 },
            { transform: "none", borderRadius: "20px", opacity: 1 },
          ]
        : [
            { transform: "translateY(24px) scale(0.96)", opacity: 0 },
            { transform: "none", opacity: 1 },
          ],
      { duration: from ? 520 : 380, easing: EASE_OUT },
    );
  }, [index, originOf]);

  // The page behind must not scroll under the player. React registers wheel listeners as passive, so this one is attached by hand.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const stop = (e: WheelEvent) => e.preventDefault();
    dialog.addEventListener("wheel", stop, { passive: false });
    return () => {
      dialog.removeEventListener("wheel", stop);
      // Leave the page scrollable if the component unmounts while open (client-side navigation)
      unlock.current?.();
      unlock.current = null;
    };
  }, []);

  const close = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog?.open || closing.current) return;
    const finish = () => {
      closing.current = false;
      dialog.classList.remove("is-closing");
      dialog.close();
      unlock.current?.();
      unlock.current = null;
      onClose();
    };
    videoRef.current?.pause();
    const stage = stageRef.current;
    if (!stage || prefersReducedMotion()) {
      finish();
      return;
    }
    closing.current = true;
    dialog.classList.add("is-closing");
    const to = index === null ? null : overOrigin(stage, originOf(index));
    const animation = stage.animate(
      to
        ? [
            { transform: "none", borderRadius: "20px", opacity: 1 },
            { transform: to.transform, borderRadius: `${24 / to.scale}px`, opacity: 0.4 },
          ]
        : [
            { transform: "none", opacity: 1 },
            { transform: "translateY(16px) scale(0.96)", opacity: 0 },
          ],
      { duration: 300, easing: EASE_IN, fill: "forwards" },
    );
    animation.onfinish = () => {
      finish();
      animation.cancel();
    };
  }, [index, originOf, onClose]);

  const go = useCallback(
    (by: number) => {
      if (index === null || items.length < 2) return;
      step.current = by;
      onIndex((index + by + items.length) % items.length);
    },
    [index, items.length, onIndex],
  );

  const onKeyDown = (e: KeyboardEvent<HTMLDialogElement>) => {
    // Keys pressed on the video itself belong to its own controls (seek, volume)
    if (e.target instanceof HTMLVideoElement) return;
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      // Arrow keys follow the reading direction: in Arabic the next video is to the left
      const rtl = document.documentElement.dir === "rtl";
      go(e.key === (rtl ? "ArrowLeft" : "ArrowRight") ? 1 : -1);
      return;
    }
    // Nothing in the player scrolls, so these keys would only move the page behind it
    if (SCROLL_KEYS.has(e.key) || (e.key === " " && e.target === e.currentTarget)) e.preventDefault();
  };

  const onBackdrop = (e: MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) close();
  };

  const item = index === null ? null : items[index];
  const many = items.length > 1;

  return (
    <dialog
      ref={dialogRef}
      className="work-player"
      aria-label={item ? `${item.title} — ${item.kind}` : undefined}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onKeyDown={onKeyDown}
    >
      {item && (
        <div className="work-player-wrap" onClick={onBackdrop}>
          <button type="button" className="work-player-btn work-player-close" onClick={close} aria-label={labels.close}>
            <X size={20} aria-hidden="true" />
          </button>

          <div className="work-player-box">
            {many && (
              <button type="button" className="work-player-btn work-player-prev" onClick={() => go(-1)} aria-label={labels.previous}>
                <ChevronLeft size={22} className="rtl:-scale-x-100" aria-hidden="true" />
              </button>
            )}

            <div ref={stageRef} className="work-player-stage" data-wide={item.wide}>
              <video
                key={item.id}
                ref={videoRef}
                className="work-player-video"
                style={{ "--swap": `${step.current * 28}px` } as CSSProperties}
                src={item.src}
                poster={item.poster}
                controls
                autoPlay
                playsInline
                preload="auto"
              />
            </div>

            {many && (
              <button type="button" className="work-player-btn work-player-next" onClick={() => go(1)} aria-label={labels.next}>
                <ChevronRight size={22} className="rtl:-scale-x-100" aria-hidden="true" />
              </button>
            )}

            <p key={`${item.id}-title`} className="work-player-title">
              <b>{item.title}</b>
              <span>{item.kind}</span>
            </p>
          </div>
        </div>
      )}
    </dialog>
  );
}
