import { cloneElement, type ReactElement } from "react";

import { cn } from "@/lib/utils";

import { ButtonFace } from "./button-face";
import type { ButtonLinkProps } from "./button.types";
import { buttonVariants } from "./button.variants";

/**
 * A link that looks like a `Button`. Renders a real `<a>` (so Cmd-click,
 * middle-click and "open in new tab" work). To use `next/link`, pass it via
 * `render`.
 *
 * @example
 * <ButtonLink href="/pricing">See pricing</ButtonLink>
 * <ButtonLink render={<Link href="/pricing" />} size="lg">See pricing</ButtonLink>
 */
export function ButtonLink({
  variant,
  size,
  leadingIcon,
  trailingIcon,
  render,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  const mergedProps = {
    "data-slot": "button",
    ...props,
    className: cn(buttonVariants({ variant, size }), className),
  };
  const content = (
    <ButtonFace variant={variant} size={size}>
      {leadingIcon}
      {children}
      {trailingIcon}
    </ButtonFace>
  );

  if (render) {
    return cloneElement(render as ReactElement<Record<string, unknown>>, mergedProps, content);
  }
  return <a {...mergedProps}>{content}</a>;
}
