import type { CSSProperties } from "react";
import { LogoLockup } from "@/components/brand/Brand";
import { apps, site } from "@/lib/site";

// Static export: the year is fixed at build time.
const year = new Date().getFullYear();

const tilt = [-8, 6, -5, 9, -7, 5, -9, 7, -6, 8, -5, 7];

/** Giant wordmark: each letter springs up when the pointer passes over it. */
function GiantWordmark() {
  const word = site.name.split("");
  return (
    <p
      aria-hidden
      className="display mt-16 select-none whitespace-nowrap text-center text-[clamp(3.2rem,15.5vw,15rem)] font-bold leading-[0.85]"
    >
      {word.map((ch, i) => (
        <span
          key={i}
          className={`wave-letter ${i >= word.length - 3 ? "text-primary" : "text-on-surface"} hover:text-coral`}
          style={{ "--r": `${tilt[i % tilt.length]}deg` } as CSSProperties}
        >
          {ch}
        </span>
      ))}
    </p>
  );
}

export function Footer() {
  return (
    <footer className="mx-auto max-w-[1240px] px-5 pb-8 sm:px-8">
      <div className="flex flex-col gap-10 border-t-2 border-outline pt-10 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <LogoLockup size={40} />
          <p className="mt-4 text-on-surface-variant">{site.tagline}. Designed with Material 3 Expressive.</p>
        </div>
        <nav className="grid grid-cols-2 gap-10 text-sm" aria-label="Footer">
          <div>
            <p className="mb-3 font-bold">Apps</p>
            <ul className="space-y-2 text-on-surface-variant">
              {apps.map((a) => (
                <li key={a.playUrl}>
                  <a href={a.playUrl} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                    {a.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 font-bold">Links</p>
            <ul className="space-y-2 text-on-surface-variant">
              <li>
                <a href={site.playDeveloperUrl} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                  Google Play
                </a>
              </li>
              <li>
                <a href="#approach" className="hover:text-primary">Approach</a>
              </li>
              <li>
                <a href="#top" className="hover:text-primary">Back to top</a>
              </li>
            </ul>
          </div>
        </nav>
      </div>

      <GiantWordmark />

      <p className="mt-6 text-center text-sm text-on-surface-variant">
        © {year} {site.name}. Made with lots of springs.
      </p>
    </footer>
  );
}
