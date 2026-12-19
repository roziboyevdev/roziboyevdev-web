"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/** Buttery inertial scrolling on desktop; native scroll on touch and for reduced motion. */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      autoRaf: true,
      anchors: { offset: -80 },
      lerp: 0.085,
      wheelMultiplier: 0.95,
    });
    return () => lenis.destroy();
  }, []);
  return null;
}
