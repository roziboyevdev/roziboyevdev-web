import { MorphShape } from "@/components/motion/MorphShape";
import { Reveal } from "@/components/motion/Reveal";
import { Magnetic } from "@/components/motion/Magnetic";
import { Sparkle } from "@/components/brand/Brand";
import { ArrowIcon, ButtonLink, PlayIcon } from "@/components/ui/Button";
import { site } from "@/lib/site";
import { ShapeToy } from "./ShapeToy";

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-[1240px] scroll-mt-24 px-5 pb-20 sm:px-8">
      <Reveal y={100}>
        <div className="relative overflow-clip rounded-[48px] bg-brand-violet px-7 py-16 text-white sm:rounded-[72px] sm:px-14 sm:py-20">
          <MorphShape
            sequence={["circle", "clover4", "square", "cookie6"]}
            className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 text-[#7d55f0]"
            hold={2400}
          />
          <MorphShape
            sequence={["sunny", "cookie9", "clover8", "softBurst", "flower"]}
            className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 text-[#7d55f0]"
            hold={2000}
          />
          <Sparkle className="absolute left-[46%] top-10 hidden h-8 w-8 animate-spin-slow text-amber sm:block" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold">
                <Sparkle className="h-4 w-4 text-lime" /> Let&apos;s talk
              </p>
              <h2 className="display text-[clamp(2.8rem,7vw,6rem)] font-bold">
                Have an idea
                <br />
                for an <span className="text-lime">app?</span>
              </h2>
              <p className="mt-6 max-w-lg text-lg text-white/80 sm:text-xl">
                From a first sketch to a release on Google Play and the App Store, let&apos;s make it fast, friendly and
                expressive.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                {site.contactEmail ? (
                  <Magnetic>
                    <ButtonLink href={`mailto:${site.contactEmail}`} size="md" variant="lime">
                      Write to me
                      <ArrowIcon />
                    </ButtonLink>
                  </Magnetic>
                ) : null}
                <Magnetic>
                  <ButtonLink
                    href={site.playDeveloperUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    size="md"
                    variant={site.contactEmail ? "tonal" : "lime"}
                  >
                    <PlayIcon />
                    All apps on Google Play
                  </ButtonLink>
                </Magnetic>
              </div>
            </div>
            <div className="flex justify-center">
              <ShapeToy />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
