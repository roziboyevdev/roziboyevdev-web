import Image from "next/image";
import type { CSSProperties } from "react";
import { SplitWords } from "@/components/motion/SplitWords";
import { Magnetic } from "@/components/motion/Magnetic";
import { Sparkle } from "@/components/brand/Brand";
import { ArrowIcon, ButtonLink, PlayIcon } from "@/components/ui/Button";
import { apps, site } from "@/lib/site";
import { HeroArt } from "./HeroArt";
import { FloatingShapes } from "./FloatingShapes";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section id="top" className="relative isolate">
      {/* Pastel aura: soft radial gradients that drift slowly */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="aura aura-a -right-[10%] -top-[20%] h-[80vh] w-[80vh] bg-[radial-gradient(circle,var(--tint-violet)_0%,transparent_65%)]" />
        <div className="aura aura-b -left-[15%] top-[30%] h-[70vh] w-[70vh] bg-[radial-gradient(circle,var(--tint-lime)_0%,transparent_62%)]" />
        <div className="aura aura-a bottom-[-25%] left-[35%] h-[60vh] w-[60vh] bg-[radial-gradient(circle,var(--tint-coral)_0%,transparent_60%)] [animation-delay:-6s]" />
        <div className="aura aura-b right-[20%] top-[10%] h-[40vh] w-[40vh] bg-[radial-gradient(circle,var(--tint-amber)_0%,transparent_60%)] [animation-delay:-3s]" />
      </div>
      <FloatingShapes />

      <div className="relative mx-auto grid min-h-[100svh] max-w-[1240px] items-center gap-12 px-5 pb-20 pt-28 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:pt-24">
        <div className="relative z-10">
          <p className="pop-in mb-7 inline-flex items-center gap-2 rounded-full border border-outline bg-white/70 px-4 py-2 text-sm font-semibold text-on-surface-variant backdrop-blur" style={d(0)}>
            <Sparkle className="h-4 w-4 animate-spin-slow text-primary" />
            Flutter · Material 3 Expressive
          </p>

          <h1 className="display text-[clamp(3.3rem,8.6vw,7.6rem)] font-bold">
            <SplitWords words={["Apps", "that", "feel"]} />{" "}
            <br />
            <SplitWords
              delay={320}
              words={[
                {
                  key: "alive",
                  node: (
                    <span className="group relative inline-block px-[0.14em]">
                      <span
                        className="pop-in shape-shift absolute inset-x-0 bottom-[0.04em] top-[0.14em] -z-10 rounded-[0.4em] bg-lime group-hover:-rotate-3 group-hover:scale-x-105 group-hover:rounded-[0.6em]"
                        style={d(650)}
                      />
                      <span className="text-on-lime">alive.</span>
                    </span>
                  ),
                },
              ]}
            />
          </h1>

          <p className="fade-up mt-7 max-w-[34rem] text-lg leading-relaxed text-on-surface-variant sm:text-xl" style={d(500)}>
            {site.description}
          </p>

          <div className="fade-up mt-10 flex flex-wrap items-center gap-3" style={d(650)}>
            <Magnetic>
              <ButtonLink href="#apps" size="md">
                See the apps
                <ArrowIcon className="h-5 w-5 rotate-[135deg] transition-transform duration-500 group-hover/btn:translate-y-0.5" />
              </ButtonLink>
            </Magnetic>
            <Magnetic>
              <ButtonLink href={site.playDeveloperUrl} target="_blank" rel="noopener noreferrer" size="md" variant="tonal">
                <PlayIcon />
                Google Play
              </ButtonLink>
            </Magnetic>
          </div>

          <div className="fade-up mt-10 flex items-center gap-4" style={d(800)}>
            <div className="flex -space-x-3">
              {apps.map((a, i) => (
                <Image
                  key={a.playUrl}
                  src={a.icon}
                  alt=""
                  width={44}
                  height={44}
                  className="h-11 w-11 rounded-[14px] border-[3px] border-surface"
                  style={{ rotate: `${i ? 8 : -6}deg` }}
                />
              ))}
            </div>
            <p className="text-sm font-semibold text-on-surface-variant">
              <span className="text-on-surface">{apps.length} apps</span> live on Google Play
            </p>
          </div>
        </div>

        <HeroArt />
      </div>

      {/* Scroll cue */}
      <a
        href="#apps"
        aria-label="Scroll to apps"
        className="fade-up absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-on-surface-variant lg:flex"
        style={d(1200)}
      >
        <span className="flex h-11 w-7 justify-center rounded-full border-2 border-outline pt-2">
          <span className="h-2.5 w-1.5 animate-bounce rounded-full bg-primary" />
        </span>
        Scroll
      </a>
    </section>
  );
}
