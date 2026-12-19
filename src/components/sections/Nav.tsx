"use client";

import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { LogoLockup } from "@/components/brand/Brand";
import { ButtonLink, PlayIcon } from "@/components/ui/Button";
import { Magnetic } from "@/components/motion/Magnetic";
import { site } from "@/lib/site";

const links = [
  { href: "#apps", label: "Apps" },
  { href: "#approach", label: "Approach" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 400 && y > prev + 2);
    if (y < prev - 2) setHidden(false);
  });

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:pt-4"
      initial={{ y: -90 }}
      animate={{ y: hidden ? -100 : 0 }}
      transition={{ type: "spring", stiffness: 170, damping: 22 }}
    >
      <motion.nav
        animate={{ maxWidth: scrolled ? 880 : 1240 }}
        transition={{ type: "spring", stiffness: 140, damping: 22 }}
        className={`flex h-16 w-full items-center justify-between rounded-full pl-4 pr-2 transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled ? "border border-outline bg-white/70 backdrop-blur-xl" : "border border-transparent bg-transparent"
        }`}
      >
        <a href="#top" aria-label={`${site.name} home`} className="shape-shift hover:-rotate-2">
          <LogoLockup size={34} />
        </a>
        <ul className="relative hidden items-center gap-1 md:flex" onPointerLeave={() => setActive(null)}>
          {links.map((l) => (
            <li key={l.href} className="relative">
              {active === l.href ? (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-tint-violet"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              ) : null}
              <a
                href={l.href}
                onPointerEnter={() => setActive(l.href)}
                className="relative block rounded-full px-4 py-2 font-semibold text-on-surface-variant transition-colors hover:text-on-surface"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <Magnetic strength={0.25}>
          <ButtonLink href={site.playDeveloperUrl} target="_blank" rel="noopener noreferrer" variant="ink" size="sm">
            <PlayIcon />
            <span className="hidden sm:inline">Google Play</span>
            <span className="sm:hidden">Play</span>
          </ButtonLink>
        </Magnetic>
      </motion.nav>
    </motion.header>
  );
}
