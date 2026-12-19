"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { morphPath, shape, type ShapeName } from "@/lib/shapes";

type Props = {
  /** Shapes to cycle through, in order. */
  sequence: ShapeName[];
  /** Time each shape is held, in ms. */
  hold?: number;
  className?: string;
  /** Fill colour; defaults to currentColor. */
  fill?: string;
  /** Also rotate a little on every morph. */
  turn?: number;
};

const SIZE = 200;

/**
 * Cycles through M3 shapes. The outline morph itself is critically damped (no
 * distortion); the Expressive bounce comes from a springy scale + rotation on top.
 */
export function MorphShape({ sequence, hold = 2200, className, fill = "currentColor", turn = 45 }: Props) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { margin: "100px" });
  const reduce = useReducedMotion();

  const progress = useMotionValue(1);
  const rotate = useMotionValue(0);
  const scale = useMotionValue(1);
  const from = useRef(shape(sequence[0]));
  const to = useRef(shape(sequence[0]));
  const index = useRef(0);

  const d = useTransform(progress, (p) => morphPath(from.current, to.current, p, SIZE));

  useEffect(() => {
    if (!inView || reduce || sequence.length < 2) return;
    const id = window.setInterval(() => {
      index.current = (index.current + 1) % sequence.length;
      from.current = to.current;
      to.current = shape(sequence[index.current]);
      progress.jump(0);
      // M3 "default spatial" feel: quick, no overshoot on the outline
      animate(progress, 1, { type: "spring", stiffness: 220, damping: 30 });
      animate(rotate, rotate.get() + turn, { type: "spring", stiffness: 90, damping: 13 });
      animate(scale, [1, 0.94, 1], { duration: 0.7, ease: [0.34, 1.56, 0.64, 1] });
    }, hold);
    return () => window.clearInterval(id);
  }, [inView, reduce, sequence, hold, turn, progress, rotate, scale]);

  return (
    <motion.svg
      ref={ref}
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      className={`overflow-visible ${className ?? ""}`}
      style={{ rotate, scale }}
      aria-hidden
    >
      <motion.path d={d} fill={fill} />
    </motion.svg>
  );
}
