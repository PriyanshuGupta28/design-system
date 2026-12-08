import type { Button as BaseButton } from "@base-ui/react/button";
import type { ComponentPropsWithoutRef, ReactElement, ReactNode } from "react";

import type { VariantProps } from "@/lib/utils";

import type { buttonVariants } from "./button.variants";

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;

export interface ButtonProps extends BaseButton.Props, ButtonVariantProps {
  /** Shows a spinner, sets `aria-busy` and disables the button while keeping it focusable. */
  loading?: boolean;
  /** Icon rendered before the label. */
  leadingIcon?: ReactNode;
  /** Icon rendered after the label. */
  trailingIcon?: ReactNode;
}

export interface ButtonLinkProps
  extends ComponentPropsWithoutRef<"a">,
    ButtonVariantProps {
  /** Icon rendered before the label. */
  leadingIcon?: ReactNode;
  /** Icon rendered after the label. */
  trailingIcon?: ReactNode;
  /** Replace the `<a>` with another link component, e.g. `<Link href="/x" />`. */
  render?: ReactElement;
}
