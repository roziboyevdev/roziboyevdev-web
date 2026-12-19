import Image from "next/image";
import { OFFICIAL_VIEWBOX, officialPath, sparklePath, type ShapeName } from "@/lib/shapes";

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-bold tracking-[-0.03em] ${className}`}>
      roziboyev<span className="text-primary">dev</span>
    </span>
  );
}

export function LogoLockup({ size = 36 }: { size?: number }) {
  return (
    <span className="flex items-center gap-2.5">
      <Image src="/brand/mark.svg" alt="" width={size} height={size} priority />
      <Wordmark className="text-[1.35rem] leading-none" />
    </span>
  );
}

export function Sparkle({ className, fill = "currentColor" }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <path d={sparklePath(100)} fill={fill} />
    </svg>
  );
}

/** Static M3 shape, drawn from the official outline (a circle fills the box exactly). */
export function ShapeSvg({
  name,
  className,
  fill = "currentColor",
}: {
  name: ShapeName;
  className?: string;
  fill?: string;
}) {
  return (
    <svg viewBox={OFFICIAL_VIEWBOX} className={`overflow-visible ${className ?? ""}`} aria-hidden>
      <path d={officialPath(name)} fill={fill} />
    </svg>
  );
}
