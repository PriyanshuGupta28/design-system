import { cn } from "@/lib/utils";

import { IconBase, type IconProps } from "./icon-base";

/** Indeterminate loading indicator: a faint track and a spinning arc. Motion is decorative. */
export function SpinnerIcon({ className, ...props }: IconProps) {
  return (
    <IconBase className={cn("animate-spin", className)} {...props}>
      <circle cx="12" cy="12" r="9" opacity={0.2} />
      <path d="M21 12a9 9 0 0 0-9-9" />
    </IconBase>
  );
}
