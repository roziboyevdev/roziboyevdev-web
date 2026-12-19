"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "motion/react";
import { staticPath } from "@/lib/shapes";

const S = 76;
// Same point count → `d` interpolates cleanly between the two official shapes.
const CIRCLE = staticPath("circle", S, 96);
const COOKIE = staticPath("cookie12", S, 96);

type Mode = "idle" | "link" | "label";

/**
 * Desktop-only follower.
 *  - idle:  small ring + dot
 *  - link:  fades away so the native pointer and the button label stay fully visible
 *  - label: over big interactive surfaces ([data-cursor]) it grows into an M3 cookie with a word
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<Mode>("idle");
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const dotX = useSpring(x, { stiffness: 1200, damping: 60, mass: 0.3 });
  const dotY = useSpring(y, { stiffness: 1200, damping: 60, mass: 0.3 });
  const ringX = useSpring(x, { stiffness: 380, damping: 32, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 380, damping: 32, mass: 0.6 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!fine || reduce) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- enable only after media check on the client
    setEnabled(true);
    document.documentElement.classList.add("has-blob-cursor");

    const classify = (el: Element | null) => {
      const labelled = el?.closest?.("[data-cursor]");
      if (labelled) {
        setMode("label");
        setLabel(labelled.getAttribute("data-cursor"));
      } else if (el?.closest?.("a, button")) {
        setMode("link");
        setLabel(null);
      } else {
        setMode("idle");
        setLabel(null);
      }
    };
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      classify(e.target as Element | null);
    };
    // Scrolling moves content under a still pointer: re-check what is beneath it.
    let frame = 0;
    const scroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => classify(document.elementFromPoint(x.get(), y.get())));
    };
    const leave = () => setVisible(false);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("pointerleave", leave);
      document.documentElement.classList.remove("has-blob-cursor");
    };
  }, [x, y]);

  if (!enabled) return null;

  const isLabel = mode === "label";
  const shown = visible && mode !== "link";
  const spring = { type: "spring" as const, stiffness: 380, damping: 26 };

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100]">
      <motion.div
        className="absolute left-0 top-0"
        style={{ x: ringX, y: ringY }}
      >
        {/* In label mode the blob sits beside the pointer like a sticker, never on top of what you point at. */}
        <motion.div
          className="absolute left-0 top-0"
          initial={false}
          animate={{ x: isLabel ? 46 : 0, y: isLabel ? 40 : 0 }}
          transition={spring}
        >
          <motion.svg
            viewBox={`0 0 ${S} ${S}`}
            className="-translate-x-1/2 -translate-y-1/2 overflow-visible"
            width={S}
            height={S}
            initial={false}
            animate={{
              scale: !shown ? 0.2 : isLabel ? 1 : 0.4,
              opacity: shown ? 1 : 0,
              rotate: isLabel ? 30 : 0,
            }}
            transition={spring}
          >
            <motion.path
              initial={false}
              animate={{
                d: isLabel ? COOKIE : CIRCLE,
                fill: isLabel ? "rgba(212,246,107,1)" : "rgba(106,61,232,0)",
                stroke: isLabel ? "rgba(106,61,232,0)" : "rgba(106,61,232,0.5)",
              }}
              strokeWidth={isLabel ? 0 : 5}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
          </motion.svg>
          <AnimatePresence>
            {isLabel && label ? (
              <motion.span
                key={label}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                transition={spring}
                className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-sm font-bold text-on-lime"
              >
                {label}
              </motion.span>
            ) : null}
          </AnimatePresence>
        </motion.div>
      </motion.div>
      <motion.div
        className="absolute left-0 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary"
        style={{ x: dotX, y: dotY }}
        animate={{ opacity: visible && mode !== "link" ? 1 : 0 }}
        transition={{ duration: 0.15 }}
      />
    </div>
  );
}
