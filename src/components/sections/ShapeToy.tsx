"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from "motion/react";
import { staticPath, sparklePath, type ShapeName } from "@/lib/shapes";

const SIZE = 200;
const ORDER: ShapeName[] = ["cookie12", "clover4", "sunny", "flower", "square", "burst", "cookie6", "clover8"];
const PATHS = ORDER.map((n) => staticPath(n, SIZE, 96));
const COLORS = ["#d4f66b", "#ff6b4a", "#ffb938", "#ffffff", "#b7a1ff"];
const BIT_SHAPES: ShapeName[] = ["circle", "clover4", "cookie9", "square", "burst"];
const BIT_PATHS = BIT_SHAPES.map((n) => staticPath(n, 24, 32));
const SPARK = sparklePath(24);

type Particle = { id: number; x: number; y: number; r: number; s: number; d: string; c: string };

/** Tap the shape: it squashes, morphs to the next M3 shape and throws confetti made of shapes. */
export function ShapeToy() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [bits, setBits] = useState<Particle[]>([]);
  const nextId = useRef(0);
  const squash = useAnimationControls();

  const pop = () => {
    setI((v) => (v + 1) % PATHS.length);
    if (reduce) return;
    squash.start({
      scaleX: [1, 1.18, 0.92, 1],
      scaleY: [1, 0.82, 1.08, 1],
      transition: { duration: 0.6, ease: [0.2, 0, 0, 1] },
    });
    const batch: Particle[] = Array.from({ length: 16 }, (_, k) => {
      const angle = (k / 16) * Math.PI * 2 + Math.random() * 0.4;
      const dist = 140 + Math.random() * 120;
      return {
        id: nextId.current++,
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist,
        r: (Math.random() - 0.5) * 540,
        s: 0.7 + Math.random() * 0.9,
        d: k % 4 === 0 ? SPARK : BIT_PATHS[k % BIT_PATHS.length],
        c: COLORS[k % COLORS.length],
      };
    });
    setBits((b) => [...b, ...batch]);
  };

  return (
    <div className="relative flex aspect-square w-full max-w-[380px] items-center justify-center">
      <AnimatePresence>
        {bits.map((p) => (
          <motion.svg
            key={p.id}
            viewBox="0 0 24 24"
            className="pointer-events-none absolute h-6 w-6"
            initial={{ x: 0, y: 0, scale: 0, rotate: 0, opacity: 1 }}
            animate={{ x: p.x, y: p.y, scale: [0, p.s, 0], rotate: p.r, opacity: 1 }}
            transition={{ type: "spring", stiffness: 60, damping: 12, scale: { duration: 1.1, times: [0, 0.3, 1] } }}
            onAnimationComplete={() => setBits((b) => b.filter((q) => q.id !== p.id))}
            aria-hidden
          >
            <path d={p.d} fill={p.c} />
          </motion.svg>
        ))}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={pop}
        data-cursor="Tap!"
        aria-label="Play with the shape"
        className="relative h-full w-full rounded-full focus-visible:outline-offset-8"
        whileHover={{ scale: 1.04, rotate: 8 }}
        whileTap={{ scale: 0.88 }}
        transition={{ type: "spring", stiffness: 300, damping: 14 }}
      >
        <motion.svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="h-full w-full" animate={squash} aria-hidden>
          {/* offset "sticker" layer for depth */}
          <motion.path
            animate={{ d: PATHS[(i + 1) % PATHS.length] }}
            transition={{ type: "spring", stiffness: 160, damping: 28 }}
            fill="rgba(30,26,46,0.22)"
            transform="translate(8 10)"
          />
          <motion.path
            animate={{ d: PATHS[i], rotate: i * 45 }}
            style={{ originX: "50%", originY: "50%" }}
            transition={{
              d: { type: "spring", stiffness: 220, damping: 30 },
              rotate: { type: "spring", stiffness: 140, damping: 10 },
            }}
            fill="#d4f66b"
          />
        </motion.svg>
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-xl font-bold text-on-lime">
          tap me
        </span>
      </motion.button>
    </div>
  );
}
