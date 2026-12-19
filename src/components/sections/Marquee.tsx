"use client";

import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { ShapeSvg } from "@/components/brand/Brand";
import type { ShapeName } from "@/lib/shapes";

type Item = { label: string; shape: ShapeName; color: string };

const rowA: Item[] = [
  { label: "Flutter", shape: "cookie9", color: "text-lime" },
  { label: "Material 3 Expressive", shape: "clover4", color: "text-coral" },
  { label: "Android", shape: "circle", color: "text-amber" },
  { label: "iOS", shape: "square", color: "text-[#b7a1ff]" },
];
const rowB: Item[] = [
  { label: "Smooth motion", shape: "sunny", color: "text-primary" },
  { label: "Clean UI", shape: "flower", color: "text-coral" },
  { label: "Fast start-up", shape: "burst", color: "text-primary" },
  { label: "Friendly", shape: "cookie12", color: "text-amber" },
];

const wrap = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

/** A ticker that speeds up, reverses and leans with your scroll velocity. */
function Row({ items, base, className }: { items: Item[]; base: number; className: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 300 });
  const factor = useTransform(smooth, [0, 1000], [0, 4], { clamp: false });
  const skewX = useTransform(smooth, [-2500, 0, 2500], [10, 0, -10]);
  const x = useTransform(baseX, (v) => `${wrap(-25, 0, v)}%`);
  const dir = useRef(1);

  useAnimationFrame((_, delta) => {
    if (!inView || reduce) return;
    let move = dir.current * base * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    move += dir.current * move * f;
    baseX.set(baseX.get() + move);
  });

  const list = (hidden: boolean) => (
    <ul aria-hidden={hidden} className="flex shrink-0 items-center gap-10 pr-10">
      {items.map((it) => (
        <li key={it.label} className="flex items-center gap-10 whitespace-nowrap">
          <span className="text-[clamp(1.8rem,3.8vw,3rem)] font-bold tracking-tight">{it.label}</span>
          <ShapeSvg name={it.shape} className={`h-10 w-10 ${it.color}`} />
        </li>
      ))}
    </ul>
  );

  return (
    <div ref={ref} className={`overflow-hidden py-5 ${className}`}>
      <motion.div className="flex w-max will-change-transform" style={{ x, skewX }}>
        {list(false)}
        {list(true)}
        {list(true)}
        {list(true)}
      </motion.div>
    </div>
  );
}

export function Marquee() {
  return (
    <div className="relative py-10" aria-label="Tools and focus areas">
      <Row items={rowA} base={-2.2} className="relative z-10 -rotate-[2deg] bg-ink text-on-ink" />
      <Row items={rowB} base={2.2} className="relative mt-2 -rotate-[1.5deg] bg-lime text-on-lime" />
    </div>
  );
}
