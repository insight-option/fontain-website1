"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import ServiceIcon from "@/components/ServiceIcon";
import type { ServiceIconName } from "@/lib/services";

export type OrbitItem = {
  slug: string;
  title: string;
  icon: ServiceIconName;
  href: string;
};

const HOLD = 2600;

/**
 * Showpiece of the services page: every service sits on a ring that turns one step at a time.
 * The one at the top is named in the middle, and each icon is the link to its service.
 * Pointing at an icon (or tabbing to it) brings it to the top and stops the ring while you are there.
 */
export default function ServicesOrbit({ items, more, label }: { items: OrbitItem[]; more: string; label: string }) {
  const n = items.length;
  // Counts up for ever so the ring always turns the same way; the service on show is turn mod n
  const [turn, setTurn] = useState(0);
  const root = useRef<HTMLDivElement | null>(null);
  const held = useRef(false);
  const active = ((turn % n) + n) % n;

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let seen = true;
    const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    const id = window.setInterval(() => {
      if (!held.current && seen && !document.hidden) setTurn((t) => t + 1);
    }, HOLD);
    return () => {
      window.clearInterval(id);
      io.disconnect();
    };
  }, []);

  /** Bring item i to the top the short way round */
  const bring = (i: number) =>
    setTurn((t) => {
      let d = i - (((t % n) + n) % n);
      if (d > n / 2) d -= n;
      if (d < -n / 2) d += n;
      return t + d;
    });

  const step = 360 / n;
  const cur = items[active];

  return (
    <div
      ref={root}
      className="orbit"
      style={{ "--rot": `${-turn * step}deg` } as CSSProperties}
      onPointerEnter={() => (held.current = true)}
      onPointerLeave={() => (held.current = false)}
      onFocus={() => (held.current = true)}
      onBlur={() => (held.current = false)}
    >
      <span className="orbit-track" aria-hidden="true" />
      <span className="orbit-dash" aria-hidden="true" />
      <span className="orbit-beam" aria-hidden="true" />

      <ul className="orbit-ring" aria-label={label}>
        {items.map((s, i) => (
          <li key={s.slug} style={{ "--a": `${i * step}deg` } as CSSProperties}>
            <Link
              href={s.href}
              className={`orbit-node ${i === active ? "is-on" : ""}`}
              aria-label={s.title}
              onPointerEnter={() => bring(i)}
              onFocus={() => bring(i)}
            >
              <ServiceIcon name={s.icon} size={20} />
            </Link>
          </li>
        ))}
      </ul>

      {/* The same link as the icon at the top, so it stays out of the tab order and the accessibility tree */}
      <Link href={cur.href} className="orbit-core" tabIndex={-1} aria-hidden="true">
        <span className="orbit-core-in" key={active}>
          <span className="orbit-core-icon">
            <ServiceIcon name={cur.icon} size={26} />
          </span>
          <span className="orbit-core-title">{cur.title}</span>
          <span className="orbit-core-more">
            {more}
            <ArrowRight size={14} className="rtl:-scale-x-100" aria-hidden="true" />
          </span>
        </span>
      </Link>
    </div>
  );
}
