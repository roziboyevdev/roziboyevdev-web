import Image from "next/image";
import type { CSSProperties } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { MorphShape } from "@/components/motion/MorphShape";
import { TiltCard } from "@/components/motion/TiltCard";
import { ShapeSvg, Sparkle } from "@/components/brand/Brand";
import { ArrowIcon, PlayIcon } from "@/components/ui/Button";
import { apps, site, type AppEntry } from "@/lib/site";
import { clipPolygon } from "@/lib/shapes";

const tone: Record<AppEntry["tone"], { card: string; chip: string; blob: string; sticker: string }> = {
  primary: {
    card: "bg-primary-container text-on-primary-container",
    chip: "bg-white/70",
    blob: "text-[#d9ccff]",
    sticker: "bg-brand-violet",
  },
  coral: {
    card: "bg-tint-coral text-[#3d0b00]",
    chip: "bg-white/70",
    blob: "text-[#ffd2c6]",
    sticker: "bg-coral",
  },
  lime: { card: "bg-tint-lime text-on-lime", chip: "bg-white/70", blob: "text-lime", sticker: "bg-lime" },
  amber: { card: "bg-tint-amber text-on-amber", chip: "bg-white/70", blob: "text-amber/40", sticker: "bg-amber" },
};

// Icon mask morphs from the M3 square to the 12-sided cookie on hover (equal point count → CSS interpolates the polygon).
const ICON = 112;
const maskA = clipPolygon("square", 120);
const maskB = clipPolygon("cookie12", 120);
const maskStyle = { "--mask-a": maskA, "--mask-b": maskB } as CSSProperties;

function AppCard({ app, index }: { app: AppEntry; index: number }) {
  const t = tone[app.tone];
  return (
    <Reveal delay={index * 0.1} y={80} className="h-full">
      <TiltCard className="rounded-[44px]">
        <a
          href={app.playUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="Open"
          className={`shape-shift group relative flex h-full flex-col overflow-clip rounded-[44px] p-7 sm:p-9 hover:rounded-[76px] ${t.card}`}
        >
          <ShapeSvg
            name={index % 2 ? "clover8" : "cookie12"}
            className={`shape-shift pointer-events-none absolute -right-20 -top-20 h-72 w-72 ${t.blob} group-hover:rotate-90 group-hover:scale-125`}
          />

          {/* Icon with a "sticker" offset layer instead of a drop shadow */}
          <div className="relative h-[112px] w-[112px] shrink-0 [transform:translateZ(40px)]" style={maskStyle}>
            <div
              className={`absolute inset-0 translate-x-2 translate-y-2 transition-[clip-path,translate,rotate] duration-700 [clip-path:var(--mask-a)] [transition-timing-function:var(--ease-emphasized)] group-hover:translate-x-3.5 group-hover:translate-y-3.5 group-hover:rotate-12 group-hover:[clip-path:var(--mask-b)] ${t.sticker}`}
            />
            <div className="relative h-full w-full transition-[clip-path,rotate] duration-700 [clip-path:var(--mask-a)] [transition-timing-function:var(--ease-emphasized)] group-hover:rotate-12 group-hover:[clip-path:var(--mask-b)]">
              <Image src={app.icon} alt={`${app.name} icon`} width={ICON} height={ICON} className="h-full w-full object-cover" />
            </div>
          </div>

          <h3 className="relative mt-9 text-[clamp(1.8rem,3vw,2.4rem)] font-bold leading-tight tracking-tight [transform:translateZ(30px)]">
            {app.name}
          </h3>
          <p className="relative mt-1 font-semibold opacity-80">{app.short}</p>
          <p className="relative mt-4 max-w-md leading-relaxed opacity-80">{app.description}</p>
          <ul className="relative mt-6 flex flex-wrap gap-2">
            {app.tags.map((tag, i) => (
              <li
                key={tag}
                className={`shape-shift rounded-full px-3.5 py-1.5 text-sm font-semibold group-hover:-translate-y-1 ${t.chip}`}
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                {tag}
              </li>
            ))}
          </ul>
          <span className="relative mt-auto inline-flex items-center gap-2 pt-10 font-bold">
            <PlayIcon className="h-5 w-5" />
            Get it on Google Play
            <ArrowIcon className="shape-shift h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </span>
        </a>
      </TiltCard>
    </Reveal>
  );
}

export function Apps() {
  return (
    <section id="apps" className="mx-auto max-w-[1240px] scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
      <Reveal className="mb-14 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 font-semibold text-primary">
            <Sparkle className="h-4 w-4 animate-spin-slow" /> Apps in the wild
          </p>
          <h2 className="display max-w-2xl text-[clamp(2.6rem,6vw,5rem)] font-bold">
            Made for real people, every day.
          </h2>
        </div>
        <p className="max-w-sm text-lg text-on-surface-variant">
          Learning tools used by students and language learners across Uzbekistan and beyond.
        </p>
      </Reveal>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-[1fr_1fr_0.8fr]">
        {apps.map((app, i) => (
          <AppCard key={app.playUrl} app={app} index={i} />
        ))}
        <Reveal delay={0.2} y={80} className="h-full md:col-span-2 lg:col-span-1">
          <TiltCard className="rounded-[44px]">
            <a
              href={site.playDeveloperUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Follow"
              className="shape-shift group relative flex h-full min-h-[340px] flex-col justify-between overflow-clip rounded-[44px] bg-ink p-7 text-on-ink hover:rounded-[76px] sm:p-9"
            >
              <MorphShape
                sequence={["clover4", "sunny", "cookie6", "softBurst", "pentagon", "circle"]}
                className="pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 text-lime"
                hold={1800}
              />
              <MorphShape
                sequence={["circle", "flower", "square", "cookie9"]}
                className="pointer-events-none absolute -left-10 top-24 h-24 w-24 text-coral"
                hold={2300}
              />
              <p className="relative text-sm font-semibold uppercase tracking-[0.2em] opacity-70">More on the way</p>
              <p className="relative text-[clamp(1.8rem,3vw,2.4rem)] font-bold leading-tight">
                New apps are
                <br />
                in the works.
              </p>
              <span className="relative inline-flex items-center gap-2 font-bold">
                Follow on Google Play
                <ArrowIcon className="shape-shift h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
            </a>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}
