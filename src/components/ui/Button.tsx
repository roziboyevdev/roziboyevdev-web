import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "filled" | "tonal" | "lime" | "ink" | "outlined";
type Size = "sm" | "md";

const colors: Record<Variant, string> = {
  filled: "bg-primary text-on-primary",
  tonal: "bg-primary-container text-on-primary-container",
  lime: "bg-lime text-on-lime",
  ink: "bg-ink text-on-ink",
  outlined: "border-2 border-outline text-on-surface",
};

/**
 * M3 Expressive button sizes (round shape):
 *   Small  40dp — radius 20, pressed 8,  16dp padding, 20dp icon, label 14
 *   Medium 56dp — radius 28, pressed 12, 24dp padding, 24dp icon, label 16
 * Radii are explicit (never `rounded-full`, which is an "infinite" radius and
 * breaks when a spring interpolates it).
 */
const sizes: Record<Size, string> = {
  sm: "h-10 gap-2 px-4 text-sm rounded-[20px] active:rounded-[8px] [&_svg]:size-5",
  md: "h-14 gap-2.5 px-6 text-base rounded-[28px] active:rounded-[12px] [&_svg]:size-6",
};

/**
 * M3 Expressive button: the corners morph tighter while pressed (fast spatial
 * spring), with an M3 state layer in the label colour (8% hover, 12% press).
 */
export function ButtonLink({
  variant = "filled",
  size = "md",
  children,
  className = "",
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}) {
  return (
    <a
      className={`btn-m3 group/btn relative isolate inline-flex select-none items-center justify-center whitespace-nowrap font-semibold ${sizes[size]} ${colors[variant]} ${className}`}
      {...rest}
    >
      {children}
    </a>
  );
}

export function ArrowIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function PlayIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M4.6 2.3c-.4.3-.6.8-.6 1.4v16.6c0 .6.2 1.1.6 1.4l9.3-9.7-9.3-9.7Zm10.8 11.4L5.9 23.6c.4.1.9.1 1.4-.2l11-6.2-2.9-3.5Zm0-3.4 2.9-3.5-11-6.2c-.5-.3-1-.3-1.4-.2l9.5 9.9Zm4.3-2.6L16.4 12l3.3 4.3 2-1.1c1.4-.8 1.4-2.6 0-3.4l-2-1.1Z" />
    </svg>
  );
}
