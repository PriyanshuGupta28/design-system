"use client";

import { Button as BaseButton } from "@base-ui/react/button";

import { SpinnerIcon } from "@/icons";
import { composeClassName } from "@/lib/utils";

import { ButtonFace } from "./button-face";
import type { ButtonProps } from "./button.types";
import { buttonVariants } from "./button.variants";

/**
 * Triggers an action. Built on Base UI Button.
 * Use `variant` for emphasis and `size` for density. For navigation use
 * `ButtonLink`: links must stay links.
 *
 * Client Component on purpose: triggers (`<DialogTrigger render={<Button />}>`)
 * hand their label to it at render time, and it has to wrap that label in its
 * face layers. As a Server Component the label would be lost.
 *
 * One native `<button>` holds three layers: the frame, the face (the black
 * "ink" surface lit from above, for `primary`) and the label span.
 *
 * @example
 * <Button variant="secondary" size="sm" onClick={save}>Save</Button>
 */
export function Button({
  variant,
  size,
  loading = false,
  leadingIcon,
  trailingIcon,
  disabled,
  focusableWhenDisabled,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <BaseButton
      data-slot="button"
      disabled={disabled || loading}
      focusableWhenDisabled={focusableWhenDisabled || loading}
      aria-busy={loading || undefined}
      className={composeClassName(buttonVariants({ variant, size }), className)}
      {...props}
    >
      <ButtonFace variant={variant} size={size}>
        {loading ? <SpinnerIcon /> : leadingIcon}
        {children}
        {trailingIcon}
      </ButtonFace>
    </BaseButton>
  );
}
