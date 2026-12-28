"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  type TouchEvent,
} from "react";
import { ChevronLeft, ChevronRight, Images, X } from "lucide-react";
import Reveal from "@/components/Reveal";
import { lockScroll, overOrigin, prefersReducedMotion, type LightboxLabels } from "./VideoLightbox";
import type { GalleryPiece } from "@/lib/design";

type Labels = LightboxLabels & { view: string };

type Props = {
  pieces: GalleryPiece[];
  /** Grid classes for the cards */
  grid: string;
  /** `sizes` of a card's picture */
  sizes: string;
  /** Cards in one row at the widest layout, for the stagger */
  perRow: number;
  labels: Labels;
  /** An extra tile that closes the grid */
  children?: ReactNode;
};

const EASE_OUT = "cubic-bezier(0.16, 1, 0.3, 1)";
const EASE_IN = "cubic-bezier(0.3, 0, 1, 1)";
const SCROLL_KEYS = new Set(["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"]);

/**
 * Design work as cards. A card opens its pictures in a full-screen viewer (native <dialog>):
 * arrows, swipe and thumbnails move between the boards of one piece, and the caption says what each one is.
 */
export default function DesignGallery({ pieces, grid, sizes, perRow, labels, children }: Props) {
  const [open, setOpen] = useState<{ piece: number; image: number } | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const frames = useRef<(HTMLElement | null)[]>([]);
  const closing = useRef(false);
  const unlock = useRef<(() => void) | null>(null);
  const step = useRef(0);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const piece = open ? pieces[open.piece] : null;
  const image = piece && open ? piece.images[open.image] : null;
  const many = (piece?.images.length ?? 0) > 1;

  // Open: the viewer grows out of the card that was pressed
  const openPiece = open?.piece ?? null;
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || openPiece === null || dialog.open) return;
    step.current = 0;
    dialog.showModal();
    unlock.current = lockScroll();
    const stage = stageRef.current;
    if (!stage || prefersReducedMotion()) return;
    const from = overOrigin(stage, frames.current[openPiece] ?? null);
    stage.animate(
      from
        ? [
            { transform: from.transform, borderRadius: `${20 / from.scale}px`, opacity: 0.5 },
            { transform: "none", borderRadius: "14px", opacity: 1 },
          ]
        : [
            { transform: "translateY(24px) scale(0.96)", opacity: 0 },
            { transform: "none", opacity: 1 },
          ],
      { duration: from ? 520 : 380, easing: EASE_OUT },
    );
  }, [openPiece]);

  // The page behind must not scroll under the viewer
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const stop = (e: WheelEvent) => e.preventDefault();
    dialog.addEventListener("wheel", stop, { passive: false });
    return () => {
      dialog.removeEventListener("wheel", stop);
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
      setOpen(null);
    };
    const stage = stageRef.current;
    if (!stage || prefersReducedMotion()) {
      finish();
      return;
    }
    closing.current = true;
    dialog.classList.add("is-closing");
    // Only the cover can shrink back into its card; any other board just fades away
    const to = open && open.image === 0 ? overOrigin(stage, frames.current[open.piece] ?? null) : null;
    const animation = stage.animate(
      to
        ? [
            { transform: "none", borderRadius: "14px", opacity: 1 },
            { transform: to.transform, borderRadius: `${20 / to.scale}px`, opacity: 0.4 },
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
  }, [open]);

  const go = useCallback((by: number) => {
    setOpen((cur) => {
      if (!cur) return cur;
      const n = pieces[cur.piece].images.length;
      if (n < 2) return cur;
      step.current = by;
      return { piece: cur.piece, image: (cur.image + by + n) % n };
    });
  }, [pieces]);

  const jump = (to: number) =>
    setOpen((cur) => {
      if (!cur || cur.image === to) return cur;
      step.current = to > cur.image ? 1 : -1;
      return { piece: cur.piece, image: to };
    });

  const isRtl = () => document.documentElement.dir === "rtl";

  const onKeyDown = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      // Arrow keys follow the reading direction: in Arabic the next board is to the left
      go(e.key === (isRtl() ? "ArrowLeft" : "ArrowRight") ? 1 : -1);
      return;
    }
    if (SCROLL_KEYS.has(e.key) || (e.key === " " && e.target === e.currentTarget)) e.preventDefault();
  };

  const onBackdrop = (e: MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) close();
  };

  const onTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    const from = touch.current;
    touch.current = null;
    if (!from) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - from.x;
    const dy = t.clientY - from.y;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
    // Swiping against the reading direction brings the next board
    go(dx < 0 !== isRtl() ? 1 : -1);
  };

  return (
    <>
      <div className={grid}>
        {pieces.map((p, i) => {
          const cover = p.images[0];
          return (
            <Reveal key={p.id} delay={(i % perRow) * 70}>
              <button
                type="button"
                className="work-design"
                onClick={() => setOpen({ piece: i, image: 0 })}
                aria-label={`${labels.view}: ${p.title} — ${p.kind}`}
              >
                <span
                  ref={(el) => void (frames.current[i] = el)}
                  className="work-design-frame"
                  style={{ aspectRatio: `${cover.w} / ${cover.h}` }}
                >
                  <Image src={cover.src} alt="" width={cover.w} height={cover.h} sizes={sizes} />
                  {p.images.length > 1 && (
                    <span className="work-design-count" aria-hidden="true">
                      <Images size={13} />
                      <span dir="ltr">{p.images.length}</span>
                    </span>
                  )}
                </span>
                <span className="work-video-name">{p.title}</span>
                <span className="work-video-kind">{p.kind}</span>
              </button>
            </Reveal>
          );
        })}
        {children}
      </div>

      <dialog
        ref={dialogRef}
        className="work-player work-viewer"
        aria-label={piece ? `${piece.title} — ${piece.kind}` : undefined}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onKeyDown={onKeyDown}
      >
        {piece && image && open && (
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

              <div
                ref={stageRef}
                className="work-viewer-stage"
                style={{ "--ar": image.w / image.h } as CSSProperties}
                onTouchStart={onTouchStart}
                onTouchEnd={onTouchEnd}
              >
                {/* The file as it was made: the optimiser would soften the small type on the boards */}
                <Image
                  key={image.src}
                  className="work-viewer-img"
                  style={{ "--swap": `${step.current * 28}px` } as CSSProperties}
                  src={image.src}
                  alt={`${piece.title} — ${image.caption}`}
                  width={image.w}
                  height={image.h}
                  unoptimized
                  loading="eager"
                />
              </div>

              {many && (
                <button type="button" className="work-player-btn work-player-next" onClick={() => go(1)} aria-label={labels.next}>
                  <ChevronRight size={22} className="rtl:-scale-x-100" aria-hidden="true" />
                </button>
              )}

              <p key={image.src} className="work-player-title work-viewer-title">
                <b>{piece.title}</b>
                <span>{image.caption}</span>
                {many && (
                  <i dir="ltr">
                    {open.image + 1} / {piece.images.length}
                  </i>
                )}
              </p>

              {many && (
                <div className="work-viewer-thumbs">
                  {piece.images.map((im, k) => (
                    <button
                      key={im.src}
                      type="button"
                      onClick={() => jump(k)}
                      aria-label={im.caption}
                      aria-current={k === open.image}
                      style={{ aspectRatio: `${im.w} / ${im.h}` }}
                    >
                      <Image src={im.src} alt="" width={im.w} height={im.h} sizes="96px" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
