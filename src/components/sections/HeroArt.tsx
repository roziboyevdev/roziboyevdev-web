"use client";

import { useEffect, type CSSProperties, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { MorphShape } from "@/components/motion/MorphShape";
import { ShapeSvg, Sparkle } from "@/components/brand/Brand";

const INK = "#1e1a2e";

type Entrance = { x: number; y: number; rotate: number };

/** One brand tile: flies in from its own corner, then floats and follows the pointer. */
function Tile({
  depth,
  mx,
  my,
  delay,
  from,
  children,
}: {
  depth: number;
  mx: MotionValue<number>;
  my: MotionValue<number>;
  delay: number;
  from: Entrance;
  children: ReactNode;
}) {
  const reduce = useReducedMotion();
  const x = useTransform(mx, (v) => v * depth);
  const y = useTransform(my, (v) => v * depth);
  return (
    <motion.div style={{ x, y }} className="relative aspect-square">
      <motion.div
        className="h-full w-full"
        initial={reduce ? false : { ...from, scale: 0.2, opacity: 0 }}
        animate={{ x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 70, damping: 11, mass: 0.9, delay }}
      >
        <div className="float h-full w-full" style={{ "--float-d": `${-delay * 3000}ms` } as CSSProperties}>
          {children}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function HeroArt() {
  const reduce = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 60, damping: 16 });
  const my = useSpring(rawY, { stiffness: 60, damping: 16 });

  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      rawX.set((e.clientX / window.innerWidth) * 2 - 1);
      rawY.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, rawX, rawY]);

  // Scroll-out: the whole composition drifts, tilts and shrinks as the hero leaves.
  const { scrollY } = useScroll();
  const outY = useTransform(scrollY, [0, 900], [0, 180]);
  const outRotate = useTransform(scrollY, [0, 900], [0, -14]);
  const outScale = useTransform(scrollY, [0, 900], [1, 0.82]);

  const bgX = useTransform(mx, (v) => v * -14);
  const bgY = useTransform(my, (v) => v * -14);

  return (
    <motion.div
      style={reduce ? undefined : { y: outY, rotate: outRotate, scale: outScale }}
      className="relative mx-auto aspect-square w-full max-w-[580px] select-none"
    >
      {/* Layered morphing backdrop (two tints, offset = depth without shadows) */}
      <motion.div style={{ x: bgX, y: bgY }} className="absolute inset-0">
        <motion.div
          className="absolute inset-[2%] translate-x-[3%] translate-y-[3%]"
          initial={reduce ? false : { scale: 0, rotate: -120 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 60, damping: 13, delay: 0.05 }}
        >
          <MorphShape
            sequence={["softBurst", "clover8", "verySunny", "flower", "cookie9", "cookie12"]}
            className="h-full w-full text-tint-lime"
            hold={2900}
          />
        </motion.div>
        <motion.div
          className="absolute inset-0"
          initial={reduce ? false : { scale: 0, rotate: 90 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 70, damping: 12, delay: 0.15 }}
        >
          <MorphShape
            sequence={["cookie12", "softBurst", "clover8", "verySunny", "flower", "cookie9"]}
            className="h-full w-full text-primary-container"
            hold={2900}
          />
        </motion.div>
      </motion.div>

      {/* Orbiting sparkles */}
      <div className="pointer-events-none absolute -inset-[8%] animate-spin-slow">
        <Sparkle className="absolute left-[8%] top-[12%] h-8 w-8 text-amber" />
        <Sparkle className="absolute right-[2%] top-[46%] h-5 w-5 text-coral" />
        <Sparkle className="absolute bottom-[6%] left-[38%] h-10 w-10 text-primary" />
      </div>

      {/* The 2×2 brand grid assembles itself */}
      <div className="absolute inset-[17%] grid grid-cols-2 gap-[6%]">
        <Tile depth={28} mx={mx} my={my} delay={0.35} from={{ x: -160, y: -120, rotate: -40 }}>
          <div className="shape-shift group flex h-full w-full items-center justify-center rounded-[34%] bg-brand-violet hover:rotate-[-10deg] hover:rounded-[50%] active:scale-90">
            <span className="shape-shift text-[clamp(3rem,9vw,6.8rem)] font-bold leading-none text-white group-hover:scale-110">
              r
            </span>
          </div>
        </Tile>
        <Tile depth={44} mx={mx} my={my} delay={0.47} from={{ x: 180, y: -140, rotate: 50 }}>
          <div className="shape-shift group relative h-full w-full hover:scale-110 active:scale-90">
            <ShapeSvg name="cookie9" className="absolute inset-0 h-full w-full animate-spin-slow text-lime" />
            <Sparkle
              className="shape-shift absolute inset-[30%] h-[40%] w-[40%] group-hover:rotate-90 group-hover:scale-125"
              fill={INK}
            />
          </div>
        </Tile>
        <Tile depth={36} mx={mx} my={my} delay={0.59} from={{ x: -170, y: 150, rotate: 35 }}>
          <div className="group relative flex h-full w-full items-center justify-center active:scale-90">
            <ShapeSvg
              name="clover4"
              className="shape-shift absolute inset-0 h-full w-full text-coral group-hover:rotate-45 group-hover:scale-110"
            />
            <span className="relative text-[clamp(1.4rem,3.6vw,2.7rem)] font-bold text-white">&lt;/&gt;</span>
          </div>
        </Tile>
        <Tile depth={24} mx={mx} my={my} delay={0.71} from={{ x: 160, y: 170, rotate: -45 }}>
          <div className="shape-shift group flex h-full w-full items-center justify-center rounded-[50%] bg-amber hover:rotate-12 hover:rounded-[30%] active:scale-90">
            <span
              className="shape-shift text-[clamp(3rem,9vw,6.8rem)] font-bold leading-none group-hover:scale-110"
              style={{ color: INK }}
            >
              d
            </span>
          </div>
        </Tile>
      </div>
    </motion.div>
  );
}
