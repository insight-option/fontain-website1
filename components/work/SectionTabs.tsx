"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";

type Tab = { id: string; label: string };

/**
 * Sticky jump bar for the work page. The dark pill slides to the section that is
 * currently on screen, so the bar doubles as a "you are here" marker.
 */
export default function SectionTabs({ tabs, label }: { tabs: Tab[]; label: string }) {
  const [active, setActive] = useState(tabs[0]?.id ?? "");
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null);
  const links = useRef<Record<string, HTMLAnchorElement | null>>({});

  // Scroll spy: the section crossing a line 40% down the viewport is the active one
  useEffect(() => {
    const sections = tabs.map((t) => document.getElementById(t.id)).filter((el): el is HTMLElement => el !== null);
    if (!sections.length || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [tabs]);

  // Measure the active link so the pill can slide under it
  useLayoutEffect(() => {
    const measure = () => {
      const el = links.current[active];
      if (el) setPill({ x: el.offsetLeft, w: el.offsetWidth });
    };
    measure();
    window.addEventListener("resize", measure);
    // Web fonts change the link widths once they arrive
    document.fonts?.ready.then(measure).catch(() => {});
    return () => window.removeEventListener("resize", measure);
  }, [active]);

  return (
    <div className="work-tabs">
      <nav className="work-tabs-inner" aria-label={label} data-ready={pill !== null}>
        <span
          className="work-tabs-pill"
          aria-hidden="true"
          style={pill ? ({ "--x": `${pill.x}px`, "--w": `${pill.w}px` } as CSSProperties) : undefined}
        />
        {tabs.map((t) => (
          <a
            key={t.id}
            href={`#${t.id}`}
            ref={(el) => void (links.current[t.id] = el)}
            aria-current={active === t.id ? "true" : undefined}
            onClick={() => setActive(t.id)}
          >
            {t.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
