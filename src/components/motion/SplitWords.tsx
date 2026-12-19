import type { CSSProperties, ReactNode } from "react";

type Word = string | { node: ReactNode; key: string };

/**
 * Headline whose words spring up one after another.
 * Pure CSS (no hydration wait), so the hero text paints immediately — good for LCP.
 */
export function SplitWords({
  words,
  className,
  delay = 80,
}: {
  words: Word[];
  className?: string;
  delay?: number;
}) {
  return (
    <span className={className}>
      {words.map((w, i) => {
        const key = typeof w === "string" ? `${w}-${i}` : w.key;
        return (
          <span key={key} className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom">
            <span
              className="word-rise inline-block"
              style={{ "--d": `${delay + i * 70}ms` } as CSSProperties}
            >
              {typeof w === "string" ? w : w.node}
            </span>
            {i < words.length - 1 ? " " : null}
          </span>
        );
      })}
    </span>
  );
}
