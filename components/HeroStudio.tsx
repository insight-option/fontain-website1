import type { CSSProperties } from "react";
import { AudioLines, Captions, Clapperboard, Stamp } from "lucide-react";
import { LogoMark } from "@/components/Logo";

type Tok = [cls: string, text: string];
type Line = { d: number; t: Tok[]; live?: boolean };

/**
 * The reel as code. Each of the four inner lines has its own rail on the timeline below.
 * The line marked `live` types itself: keep it 17 characters long, the CSS steps count on it.
 */
const CODE: Line[] = [
  { d: 0, t: [["tk-k", "const "], ["tk-f", "Reel"], ["tk-p", " = () => ("]] },
  { d: 1, t: [["tk-p", "<"], ["tk-t", "Video"], ["tk-a", " fps"], ["tk-p", "={"], ["tk-n", "60"], ["tk-p", "}>"]] },
  { d: 2, t: [["tk-p", "<"], ["tk-t", "Clip"], ["tk-a", " src"], ["tk-p", "="], ["tk-s", '"01.mp4"'], ["tk-p", " />"]] },
  { d: 2, t: [["tk-p", "<"], ["tk-t", "Caption"], ["tk-a", " sync"], ["tk-p", "="], ["tk-s", '"word"'], ["tk-p", " />"]] },
  { d: 2, t: [["tk-p", "<"], ["tk-t", "Music"], ["tk-a", " lufs"], ["tk-p", "={"], ["tk-n", "-14"], ["tk-p", "} />"]] },
  { d: 2, live: true, t: [["tk-p", "<"], ["tk-t", "Logo"], ["tk-a", " safeArea"], ["tk-p", " />"]] },
  { d: 1, t: [["tk-p", "</"], ["tk-t", "Video"], ["tk-p", ">"]] },
  { d: 0, t: [["tk-p", ");"]] },
];

/** Clips on the caption and video rails, as [start %, width %]. */
const CAPTIONS: [number, number][] = [
  [3, 17],
  [23, 21],
  [47, 15],
  [66, 24],
];
const CLIPS: [number, number][] = [
  [0, 33.5],
  [34.5, 28],
  [63.5, 36.5],
];

/** A fixed waveform: no randomness, so it is drawn the same on every render. */
const WAVE = Array.from({ length: 56 }, (_, i) => Number((0.25 + 0.75 * Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.37 + 1))).toFixed(2)));

const tok = ([cls, text]: Tok, i: number) => (
  <span key={i} className={cls}>
    {text}
  </span>
);

const at = (a: number, w: number) => ({ "--a": `${a}%`, "--w": `${w}%` }) as CSSProperties;

/**
 * Decorative studio for the home hero: the code on one side, the reel it renders on the other,
 * the editing timeline below. All motion is CSS (see "Home hero studio" in globals.css).
 * `line1` and `line2` are the hero headline, shown as the caption inside the reel.
 */
export default function HeroStudio({ line1, line2, rtl }: { line1: string; line2: string; rtl: boolean }) {
  return (
    <div className="studio" dir="ltr" aria-hidden="true">
      <div className="studio-bar">
        <span className="studio-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="studio-tab">Reel.tsx</span>
        <span className="studio-meta">1080 × 1920</span>
      </div>

      <div className="studio-body">
        <div className="studio-code">
          {CODE.map((line, i) => (
            <div key={i} className={line.live ? "studio-line is-live" : "studio-line"} style={{ "--d": line.d } as CSSProperties}>
              {line.live ? (
                <>
                  <span className="studio-type">{line.t.map(tok)}</span>
                  <i className="studio-caret" />
                </>
              ) : (
                line.t.map(tok)
              )}
            </div>
          ))}
        </div>

        <div className="studio-screen">
          <LogoMark size={30} className="studio-logo" />
          <p className="studio-cap" dir={rtl ? "rtl" : "ltr"}>
            {line1}
            <b>{line2}</b>
          </p>
          <span className="studio-progress">
            <i />
          </span>
        </div>
      </div>

      <div className="studio-timeline">
        <div className="studio-ruler" />
        <div className="studio-tracks">
          <div className="studio-track">
            <Stamp strokeWidth={2} />
            <div className="studio-rail">
              <span className="studio-clip is-logo" style={at(0, 100)} />
            </div>
          </div>
          <div className="studio-track">
            <Captions strokeWidth={2} />
            <div className="studio-rail">
              {CAPTIONS.map(([a, w]) => (
                <span key={a} className="studio-clip is-caption" style={at(a, w)} />
              ))}
            </div>
          </div>
          <div className="studio-track">
            <Clapperboard strokeWidth={2} />
            <div className="studio-rail">
              {CLIPS.map(([a, w]) => (
                <span key={a} className="studio-clip is-video" style={at(a, w)} />
              ))}
            </div>
          </div>
          <div className="studio-track">
            <AudioLines strokeWidth={2} />
            <div className="studio-rail">
              <svg className="studio-wave" viewBox="0 0 224 12" preserveAspectRatio="none">
                {WAVE.map((h, i) => (
                  <rect key={i} x={i * 4 + 1} y={(12 - h * 11) / 2} width={2} height={h * 11} rx={1} />
                ))}
              </svg>
            </div>
          </div>

          <div className="studio-headwrap">
            <span className="studio-head" />
          </div>
        </div>
      </div>
    </div>
  );
}
