import type { CSSProperties, ReactNode } from "react";
import HeroFlow, { type FlowScene } from "@/components/HeroFlow";
import type { Locale } from "@/lib/site";

const v = (i: number) => ({ "--i": i }) as CSSProperties;

type Props = {
  locale: Locale;
  eyebrow: string;
  title: string;
  subtitle?: string;
  /** A title that runs to a full sentence: smaller type, and its words follow each other faster */
  long?: boolean;
  /** Copy in the middle of the panel instead of at its start */
  center?: boolean;
  /** Live background drawn on a canvas. Leave it out when the page brings a backdrop of its own. */
  scene?: FlowScene;
  /** CSS selector of the showpiece the scene is drawn around */
  focus?: string;
  /** A layer that fills the panel behind the copy (the work wall, the about page's big words) */
  backdrop?: ReactNode;
  /** Buttons under the copy */
  actions?: ReactNode;
  /** The page's showpiece: beside the copy from lg up, under it on a phone */
  children?: ReactNode;
  className?: string;
};

/**
 * Hero of an inner page: the deep-navy panel of the home hero, shorter. What moves inside it is
 * different on every page (the scene, the backdrop and the showpiece are all the page's own), so
 * no two pages open the same way.
 */
export default function PageHero({ locale, eyebrow, title, subtitle, long = false, center = false, scene, focus, backdrop, actions, children, className = "" }: Props) {
  const words = title.split(" ");
  const step = long ? 0.55 : 1;
  const after = 1 + (words.length - 1) * step;

  return (
    <section className={`hero-dark page-hero ${center ? "is-center" : ""} ${className}`}>
      {scene && <HeroFlow rtl={locale === "ar"} scene={scene} focus={focus} />}
      {backdrop}

      <div className={`container-x page-hero-grid ${children ? "has-visual" : ""}`}>
        <div className="page-hero-copy">
          <span className="hero-eyebrow hero-in" style={v(0)}>
            <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-cyan" />
            {eyebrow}
          </span>

          <h1 className={`page-hero-title mt-5 ${long ? "is-long" : ""}`}>
            {words.map((word, i) => (
              <span key={i}>
                <span className="hw">
                  <span className={`hw-in ${i === words.length - 1 ? "hero-flow-word" : ""}`} style={v(1 + i * step)}>
                    {word}
                  </span>
                </span>{" "}
              </span>
            ))}
          </h1>

          {subtitle && (
            <p className="page-hero-sub hero-in mt-5 text-pretty text-base leading-relaxed text-white/70 sm:text-lg" style={v(after + 1.5)}>
              {subtitle}
            </p>
          )}

          {actions && (
            <div className="page-hero-actions hero-in mt-7 flex flex-wrap items-center gap-3" style={v(after + 2.5)}>
              {actions}
            </div>
          )}
        </div>

        {children && <div className="page-hero-visual">{children}</div>}
      </div>
    </section>
  );
}
