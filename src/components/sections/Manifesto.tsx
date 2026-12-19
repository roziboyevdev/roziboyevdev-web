"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ShapeSvg } from "@/components/brand/Brand";

type Token = { text: string; accent?: ReactNode };

const tokens: Token[] = [
  { text: "I" },
  { text: "design" },
  { text: "and" },
  { text: "build" },
  { text: "apps" },
  { text: "that" },
  { text: "are" },
  { text: "bold,", accent: <ShapeSvg name="clover4" className="h-[0.8em] w-[0.8em] text-coral" /> },
  { text: "friendly", accent: <ShapeSvg name="cookie9" className="h-[0.8em] w-[0.8em] text-lime" /> },
  { text: "and" },
  { text: "fast,", accent: <ShapeSvg name="burst" className="h-[0.8em] w-[0.8em] text-amber" /> },
  { text: "so" },
  { text: "people" },
  { text: "actually" },
  { text: "enjoy" },
  { text: "opening" },
  { text: "them" },
  { text: "every" },
  { text: "day." },
];

function Word({ token, progress, range }: { token: Token; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const y = useTransform(progress, range, [14, 0]);
  const accentScale = useTransform(progress, range, [0, 1]);
  const accentRotate = useTransform(progress, range, [-120, 0]);
  return (
    <span className="relative mr-[0.25em] inline-flex items-center gap-[0.18em]">
      {token.accent ? (
        <motion.span style={{ scale: accentScale, rotate: accentRotate }} className="inline-flex">
          {token.accent}
        </motion.span>
      ) : null}
      <motion.span style={{ opacity, y }} className="inline-block">
        {token.text}
      </motion.span>
    </span>
  );
}

/** Statement that "writes itself" word by word as you scroll. */
export function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });

  return (
    <section className="mx-auto max-w-[1100px] px-5 py-28 sm:px-8 sm:py-40">
      <p
        ref={ref}
        className="display text-[clamp(2.2rem,5.4vw,4.6rem)] font-bold leading-[1.08]"
        aria-label={tokens.map((t) => t.text).join(" ")}
      >
        {tokens.map((t, i) =>
          reduce ? (
            <span key={i} className="mr-[0.25em]">{t.text}</span>
          ) : (
            <Word
              key={i}
              token={t}
              progress={scrollYProgress}
              range={[i / tokens.length, (i + 1.5) / tokens.length]}
            />
          ),
        )}
      </p>
    </section>
  );
}
