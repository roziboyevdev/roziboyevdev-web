"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ShapeSvg, Sparkle } from "@/components/brand/Brand";
import type { ShapeName } from "@/lib/shapes";

type Bit = {
  shape: ShapeName | "sparkle";
  className: string;
  speed: number; // px of travel per 1000px scrolled (negative = up)
  spin: number;
};

const bits: Bit[] = [
  { shape: "clover4", className: "left-[4%] top-[18%] h-10 w-10 text-coral", speed: -260, spin: 120 },
  { shape: "cookie9", className: "left-[44%] top-[9%] h-7 w-7 text-amber", speed: -420, spin: -160 },
  { shape: "sparkle", className: "left-[38%] top-[78%] h-6 w-6 text-primary", speed: -520, spin: 200 },
  { shape: "square", className: "left-[2%] top-[82%] h-12 w-12 text-lime", speed: -180, spin: 90 },
  { shape: "flower", className: "right-[3%] top-[86%] h-9 w-9 text-primary/40", speed: -340, spin: -120 },
];

function Bit({ bit }: { bit: Bit }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, bit.speed]);
  const rotate = useTransform(scrollY, [0, 1000], [0, bit.spin]);
  return (
    <motion.div style={{ y, rotate }} className={`absolute ${bit.className}`}>
      {bit.shape === "sparkle" ? (
        <Sparkle className="h-full w-full" />
      ) : (
        <ShapeSvg name={bit.shape} className="h-full w-full" />
      )}
    </motion.div>
  );
}

/** Small M3 shapes that drift at different speeds as you scroll (depth without shadows). */
export function FloatingShapes() {
  const reduce = useReducedMotion();
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 hidden sm:block">
      {bits.map((b, i) =>
        reduce ? (
          <div key={i} className={`absolute ${b.className}`}>
            {b.shape === "sparkle" ? <Sparkle className="h-full w-full" /> : <ShapeSvg name={b.shape} className="h-full w-full" />}
          </div>
        ) : (
          <Bit key={i} bit={b} />
        ),
      )}
    </div>
  );
}
