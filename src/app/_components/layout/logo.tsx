import { cn } from "@/lib/utils";

/**
 * The Vane mark, "Shutter": four tiles turned a quarter each around a square
 * opening, fading as they go round like the blades of a vane or an iris.
 * Keep it in sync with `src/app/icon.svg` (the favicon), which hard-codes the same shapes.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex size-8 items-center justify-center rounded-[28%] bg-primary text-background shadow-sm",
        className,
      )}
    >
      <LogoMark className="size-[70%]" />
    </span>
  );
}

/** The four tiles alone, in the text colour, without the badge around them. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" className={className}>
      <rect x="3" y="3" width="11" height="7" rx="2.2" />
      <rect x="3" y="3" width="11" height="7" rx="2.2" transform="rotate(90 12 12)" opacity={0.75} />
      <rect x="3" y="3" width="11" height="7" rx="2.2" transform="rotate(180 12 12)" opacity={0.5} />
      <rect x="3" y="3" width="11" height="7" rx="2.2" transform="rotate(270 12 12)" opacity={0.3} />
    </svg>
  );
}
