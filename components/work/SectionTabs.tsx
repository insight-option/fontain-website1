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
  /** True from a click on a tab until the page has finished scrolling to its section */
  const jumping = useRef(false);
  const settle = useRef<() => void>(() => {});
  const timer = useRef<number | undefined>(undefined);

  // Scroll spy: the active section is the last one that starts above a line 40% down the viewport.
  // The observer only says when to look; reading the positions keeps it right after a jump (Home key, restored scroll).
  useEffect(() => {
    const sections = tabs.map((t) => document.getElementById(t.id)).filter((el): el is HTMLElement => el !== null);
    if (!sections.length || typeof IntersectionObserver === "undefined") return;
    const pick = () => {
      if (jumping.current) return;
      const line = window.innerHeight * 0.4;
      let current = sections[0].id;
      for (const section of sections) if (section.getBoundingClientRect().top <= line) current = section.id;
      setActive(current);
    };
    settle.current = () => {
      window.clearTimeout(timer.current);
      jumping.current = false;
      pick();
    };
    const onScrollEnd = () => settle.current();
    const io = new IntersectionObserver(pick, { rootMargin: "-40% 0px -59% 0px" });
    sections.forEach((s) => io.observe(s));
    window.addEventListener("scrollend", onScrollEnd);
    return () => {
      io.disconnect();
      window.removeEventListener("scrollend", onScrollEnd);
      window.clearTimeout(timer.current);
    };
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

  const jump = (id: string) => {
    // Hold the pill on the chosen tab while the page scrolls past the sections in between.
    // "scrollend" releases it; the timer covers browsers without that event and clicks that do not scroll.
    jumping.current = true;
    setActive(id);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => settle.current(), 1600);
  };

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
            onClick={() => jump(t.id)}
          >
            {t.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
