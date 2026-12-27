import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { localePath, type Locale } from "@/lib/site";
import type { Dictionary } from "@/lib/i18n";

const v = (i: number) => ({ "--i": i }) as CSSProperties;

/** Compact home hero: headline on one side, pitch and actions on the other, so the app video right below shows on the first screen. */
export default function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const h = dict.hero;

  return (
    <section className="hero-compact relative pt-24 pb-6 sm:pt-32 lg:pb-8">
      {/* Background: runs on behind the section below and fades out there */}
      <div aria-hidden="true" className="hero-compact-bg">
        <div className="bg-grid absolute inset-0" />
        <div
          className="blob"
          style={{ width: 460, height: 460, top: -180, insetInlineStart: -120, background: "#c9e9ff", "--dur": "24s" } as CSSProperties}
        />
        <div
          className="blob"
          style={{ width: 420, height: 420, top: 40, insetInlineEnd: -160, background: "#c6f1ec", "--dur": "28s", "--delay": "-6s" } as CSSProperties}
        />
      </div>

      <div className="container-x grid gap-6 xl:grid-cols-12 xl:items-end xl:gap-12">
        <div className="xl:col-span-7">
          <span className="eyebrow rise" style={v(0)}>
            <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-teal" />
            {h.badge}
          </span>
          <h1 className="rise mt-5 text-balance text-5xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl" style={v(1)}>
            {h.title1} <span className="text-gradient">{h.title2}</span>
          </h1>
        </div>

        <div className="xl:col-span-5">
          <p className="rise max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg" style={v(2)}>
            {h.subtitle}
          </p>
          <div className="rise mt-6 flex flex-wrap items-center gap-3" style={v(3)}>
            <Link href={localePath(locale, "/contact")} className="btn-primary px-6 py-3 text-sm sm:px-7 sm:py-3.5 sm:text-base">
              {h.ctaPrimary}
              <ArrowRight size={18} className="rtl:-scale-x-100" aria-hidden="true" />
            </Link>
            <Link href={localePath(locale, "/services")} className="btn-secondary px-6 py-3 text-sm sm:px-7 sm:py-3.5 sm:text-base">
              {h.ctaSecondary}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
