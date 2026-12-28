import type { CSSProperties } from "react";

/**
 * Backdrop of the about page: what we believe in, set very large in outline and sliding past in
 * rows that move against each other. Decorative: the same words are explained further down.
 */
export default function ValueWords({ words }: { words: string[] }) {
  // Each row starts on a different word so the rows never line up
  const rows = [0, 1, 2].map((r) => words.map((_, i) => words[(i + r * 2 + r) % words.length]));
  return (
    <div className="value-words" aria-hidden="true">
      {rows.map((row, r) => (
        <div key={r} className="value-words-row" style={{ "--r": r } as CSSProperties}>
          {/* Twice over so the row loops without a seam */}
          <div className="value-words-track">
            {[...row, ...row, ...row, ...row].map((w, i) => (
              <span key={i}>{w}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
