"use client";

import { cn } from "@/lib/utils";

import { useCopied } from "./use-copied";

/** A class name or value that copies itself. It turns solid under the pointer, like the footer's links. */
export function CopyWord({ text, className }: { text: string; className?: string }) {
  const { copied, copy } = useCopied();
  return (
    <button
      type="button"
      onClick={() => copy(text)}
      aria-label={`Copy ${text}`}
      className={cn(
        "relative -mx-1.5 w-fit rounded-sm px-1.5 py-0.5 text-left font-mono text-xs",
        "hover:bg-primary hover:text-primary-foreground",
        "focus-visible:bg-primary focus-visible:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className,
      )}
    >
      {/* The word keeps its width while it says "Copied". */}
      <span className={cn(copied && "invisible")}>{text}</span>
      <span aria-live="polite" className="absolute inset-y-0 left-1.5 flex items-center">
        {copied ? "Copied" : ""}
      </span>
    </button>
  );
}
