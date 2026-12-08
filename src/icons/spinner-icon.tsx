import { cn } from "@/lib/utils";

import { IconBase, type IconProps } from "./icon-base";

/** Indeterminate loading indicator. Spins; motion is decorative. */
export function SpinnerIcon({ className, ...props }: IconProps) {
  return (
    <IconBase className={cn("animate-spin", className)} {...props}>
      <path d="M21 12a9 9 0 1 1-6.22-8.56" />
    </IconBase>
  );
}
