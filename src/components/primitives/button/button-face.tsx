import type { ReactNode } from "react";

import type { ButtonVariantProps } from "./button.types";
import { buttonContentVariants, buttonFaceVariants } from "./button.variants";

interface ButtonFaceProps extends ButtonVariantProps {
  children: ReactNode;
}

/**
 * Layers 2 and 3 of every button: the face (surface and padding) and the
 * label span. Shared by `Button` and `ButtonLink` so both look identical.
 * Decorative only; it adds no semantics and no extra tab stops.
 */
export function ButtonFace({ variant, size, children }: ButtonFaceProps) {
  return (
    <span data-slot="button-face" className={buttonFaceVariants({ variant, size })}>
      <span data-slot="button-content" className={buttonContentVariants({ variant })}>
        {children}
      </span>
    </span>
  );
}
