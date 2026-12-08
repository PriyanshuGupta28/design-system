"use client";

import { Toggle as BaseToggle } from "@base-ui/react/toggle";

import { composeClassName } from "@/lib/utils";

import type { ToggleProps } from "./toggle.types";
import {
  toggleContentVariants,
  toggleFaceVariants,
  toggleVariants,
} from "./toggle.variants";

/**
 * A two-state button that is either pressed or not. Built on Base UI Toggle.
 * Use `pressed`/`defaultPressed`/`onPressedChange`; give icon-only toggles an `aria-label`.
 *
 * A Client Component because it wraps `children` in the face and label layers
 * (same construction as `Button`), and Base UI may supply children through `render`.
 *
 * @example
 * <Toggle aria-label="Bold" variant="outline" size="sm" defaultPressed>
 *   B
 * </Toggle>
 */
export function Toggle({
  variant,
  size,
  className,
  children,
  ...props
}: ToggleProps) {
  return (
    <BaseToggle
      data-slot="toggle"
      className={composeClassName(toggleVariants({ variant, size }), className)}
      {...props}
    >
      <span data-slot="toggle-face" className={toggleFaceVariants({ size })}>
        <span data-slot="toggle-content" className={toggleContentVariants()}>
          {children}
        </span>
      </span>
    </BaseToggle>
  );
}
