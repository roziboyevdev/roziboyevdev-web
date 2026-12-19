"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { morphPath, shape, type ShapeName } from "@/lib/shapes";
import { Reveal } from "@/components/motion/Reveal";
import { ShapeSvg, Sparkle } from "@/components/brand/Brand";

const steps: { title: string; body: string; shape: ShapeName; color: string; ink: string }[] = [
  {
    title: "Expressive by design",
    body: "Bold colour, playful shapes and springy motion from Material 3 Expressive, so an app feels friendly from the very first tap.",
    shape: "cookie12",
    color: "#6a3de8",
    ink: "#ffffff",
  },
  {
    title: "Fast on every device",
    body: "Smooth animations, a small download and a quick start, tuned to run well on budget Android phones too.",
    shape: "burst",
    color: "#d4f66b",
    ink: "#1e2a00",
  },
  {
    title: "One codebase, two stores",
    body: "Built with Flutter and shipped to both Google Play and the App Store with the same care on each platform.",
    shape: "clover4",
    color: "#ff6b4a",
    ink: "#ffffff",
  },
  {
    title: "Cared for after launch",
    body: "Regular updates and close attention to user feedback keep each app healthy long after release day.",
    shape: "square",
    color: "#ffb938",
    ink: "#2a1a00",
  },
];

const SIZE = 200;
const shapes = steps.map((s) => shape(s.shape));
const LAST = steps.length - 1;
const HOLD = 0.4; // share of each segment's ends where shape and colour stay put

// Colour holds on every step and only crossfades in the middle of a segment,
// so the scroll never parks on a muddy in-between hue.
const colorInput: number[] = [];
const colorOutput: string[] = [];
steps.forEach((s, i) => {
  const points = [i > 0 ? i - HOLD : null, i, i < LAST ? i + HOLD : null];
  for (const p of points) {
    if (p === null) continue;
    colorInput.push(p / LAST);
    colorOutput.push(s.color);
  }
});

function StickyShape({ progress }: { progress: MotionValue<number> }) {
  const d = useTransform(progress, (v) => {
    const seg = Math.min(Math.max(v, 0), 0.9999) * LAST;
    const i = Math.floor(seg);
    const t = Math.min(Math.max((seg - i - HOLD) / (1 - 2 * HOLD), 0), 1);
    const eased = t * t * (3 - 2 * t); // smoothstep between the holds
    return morphPath(shapes[i], shapes[i + 1], eased, SIZE);
  });
  const fill = useTransform(progress, colorInput, colorOutput);
  const rotate = useTransform(progress, [0, 1], [0, 270]);
  const scale = useTransform(progress, [0, 0.5, 1], [0.92, 1.04, 0.96]);
  return (
    <motion.svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="h-full w-full" style={{ rotate, scale }} aria-hidden>
      <motion.path d={d} style={{ fill }} />
    </motion.svg>
  );
}

function StepNumber({ progress }: { progress: MotionValue<number> }) {
  const [active, setActive] = useState(0);
  useMotionValueEvent(progress, "change", (v) =>
    setActive(Math.min(steps.length - 1, Math.round(v * (steps.length - 1)))),
  );
  return (
    <motion.span
      key={active}
      initial={{ scale: 0.4, opacity: 0, rotate: -20 }}
      animate={{ scale: 1, opacity: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 14 }}
      className="text-[clamp(4rem,9vw,8rem)] font-bold tabular-nums"
      style={{ color: steps[active].ink }}
    >
      0{active + 1}
    </motion.span>
  );
}

function StepText({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const c = index / LAST;
  const seg = 1 / LAST;
  const input = [c - seg * 0.75, c - seg * HOLD, c + seg * HOLD, c + seg * 0.75];
  const opacity = useTransform(progress, input, [0.18, 1, 1, 0.18]);
  const x = useTransform(progress, input, [28, 0, 0, 28]);
  const s = steps[index];
  return (
    <motion.div style={{ opacity, x }} className="flex min-h-[62vh] flex-col justify-center">
      <p className="mb-4 font-semibold text-on-surface-variant">Step 0{index + 1}</p>
      <h3 className="display text-[clamp(2.4rem,4.6vw,4.2rem)] font-bold">{s.title}</h3>
      <p className="mt-6 max-w-md text-xl leading-relaxed text-on-surface-variant">{s.body}</p>
    </motion.div>
  );
}

export function Approach() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.35", "end 0.65"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.0005 });

  return (
    <section id="approach" className="scroll-mt-24 py-24 sm:py-32">
      <Reveal className="mx-auto mb-10 max-w-[1240px] px-5 sm:px-8">
        <p className="mb-4 inline-flex items-center gap-2 font-semibold text-primary">
          <Sparkle className="h-4 w-4" /> Approach
        </p>
        <h2 className="display max-w-3xl text-[clamp(2.6rem,6vw,5rem)] font-bold">How every app gets built.</h2>
      </Reveal>

      {/* Desktop: sticky shape that morphs as you scroll */}
      <div ref={ref} className="mx-auto hidden max-w-[1240px] grid-cols-2 gap-16 px-8 lg:grid">
        <div className="relative">
          <div className="sticky top-[14vh] flex h-[72vh] items-center justify-center">
            <div className="relative aspect-square w-full max-w-[520px]">
              <StickyShape progress={reduce ? scrollYProgress : progress} />
              <div className="absolute inset-0 flex items-center justify-center">
                <StepNumber progress={scrollYProgress} />
              </div>
            </div>
          </div>
        </div>
        <div className="py-[6vh]">
          {steps.map((_, i) => (
            <StepText key={i} index={i} progress={progress} />
          ))}
        </div>
      </div>

      {/* Mobile / tablet: simple stacked cards */}
      <div className="mx-auto grid max-w-[1240px] gap-4 px-5 sm:grid-cols-2 sm:px-8 lg:hidden">
        {steps.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.05}>
            <div className="h-full rounded-[36px] bg-surface-container p-7">
              <div className="relative mb-6 h-20 w-20">
                <ShapeSvg name={s.shape} className="absolute inset-0 h-full w-full" fill={s.color} />
                <span className="absolute inset-0 flex items-center justify-center text-2xl font-bold" style={{ color: s.ink }}>
                  0{i + 1}
                </span>
              </div>
              <h3 className="text-2xl font-bold tracking-tight">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-on-surface-variant">{s.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
