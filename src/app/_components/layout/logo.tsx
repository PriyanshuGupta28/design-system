import { cn } from "@/lib/utils";

/** The mark: a small lit button, with a dot of ink in its face. */
export function Logo({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative inline-flex size-6 items-center justify-center rounded-lg border-y border-secondary-edge bg-secondary bg-secondary-sheen shadow-sm",
        className,
      )}
    >
      <span className="size-2 rounded-full bg-primary" />
    </span>
  );
}
