import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import HeroFlow from "@/components/HeroFlow";
import HeroStage from "@/components/HeroStage";
import { localePath, type Locale } from "@/lib/site";
import { videoSrc } from "@/lib/work";
import type { Dictionary } from "@/lib/i18n";

const v = (i: number) => ({ "--i": i }) as CSSProperties;

/**
 * Home hero: a deep-navy panel with the flowing ribbons behind it (<HeroFlow/>), the pitch coming
 * in word by word, and a phone and a browser showing real work (<HeroStage/>). It stays short
 * enough for the app video under it to start on the first screen.
 */
export default function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const h = dict.hero;
  const lead = h.title1.split(" ");

  return (
    <section className="hero-dark">
      <HeroFlow rtl={locale === "ar"} />

      <div className="container-x grid gap-10 pt-28 pb-14 sm:pt-32 sm:pb-16 lg:min-h-[39rem] lg:grid-cols-12 lg:items-center lg:gap-8 lg:pt-32 lg:pb-16">
        <div className="lg:col-span-7">
          <span className="hero-eyebrow hero-in" style={v(0)}>
            <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-cyan" />
            {h.badge}
          </span>

          <h1 className="hero-title mt-6">
            {lead.map((word, i) => (
              <span key={i}>
                <span className="hw">
                  <span className="hw-in" style={v(i + 1)}>
                    {word}
                  </span>
                </span>{" "}
              </span>
            ))}
            <span className="hw">
              <span className="hw-in hero-flow-word" style={v(lead.length + 1)}>
                {h.title2}
              </span>
            </span>
          </h1>

          <p className="hero-in mt-6 max-w-xl text-pretty text-base leading-relaxed text-white/70 sm:text-lg" style={v(lead.length + 3)}>
            {h.subtitle}
          </p>

          <div className="hero-in mt-8 flex flex-wrap items-center gap-3" style={v(lead.length + 4)}>
            <Link href={localePath(locale, "/contact")} className="btn-aqua px-6 py-3 text-sm sm:px-7 sm:py-3.5 sm:text-base">
              {h.ctaPrimary}
              <ArrowRight size={18} className="rtl:-scale-x-100" aria-hidden="true" />
            </Link>
            <Link href={localePath(locale, "/services")} className="btn-glass px-6 py-3 text-sm sm:px-7 sm:py-3.5 sm:text-base">
              {h.ctaSecondary}
            </Link>
          </div>
        </div>

        {/* From lg up. On a phone the ribbons carry the hero and the app video stays near the top. */}
        <div className="hidden lg:col-span-5 lg:block">
          <HeroStage reel={videoSrc("hero-reel")} poster="/work/poster/hero-reel.webp" site="/work/site/acec.webp" host="acec.qa" />
        </div>
      </div>
    </section>
  );
}
