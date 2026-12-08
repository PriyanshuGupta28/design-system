import { Toolbar as BaseToolbar } from "@base-ui/react/toolbar";

import { composeClassName } from "@/lib/utils";

import type {
  ToolbarButtonProps,
  ToolbarGroupProps,
  ToolbarInputProps,
  ToolbarLinkProps,
  ToolbarProps,
  ToolbarSeparatorProps,
} from "./toolbar.types";
import {
  toolbarButtonVariants,
  toolbarGroupVariants,
  toolbarInputVariants,
  toolbarSeparatorVariants,
  toolbarVariants,
} from "./toolbar.variants";

/**
 * A row of controls reached with one Tab stop and arrow keys. Built on Base UI
 * Toolbar. Give it an `aria-label`, and icon-only buttons an `aria-label`.
 * To use a popup trigger as a button, pass it to `render`:
 * `<ToolbarButton render={<MenuTrigger />}>…</ToolbarButton>`.
 *
 * @example
 * <Toolbar aria-label="Formatting">
 *   <ToolbarGroup aria-label="Text style">
 *     <ToolbarButton aria-label="Bold">B</ToolbarButton>
 *     <ToolbarButton aria-label="Italic">I</ToolbarButton>
 *   </ToolbarGroup>
 *   <ToolbarSeparator />
 *   <ToolbarLink href="/help">Help</ToolbarLink>
 * </Toolbar>
 */
export function Toolbar({ className, ...props }: ToolbarProps) {
  return (
    <BaseToolbar.Root
      data-slot="toolbar"
      className={composeClassName(toolbarVariants(), className)}
      {...props}
    />
  );
}

/** Groups related toolbar items; `disabled` disables them all. */
export function ToolbarGroup({ className, ...props }: ToolbarGroupProps) {
  return (
    <BaseToolbar.Group
      data-slot="toolbar-group"
      className={composeClassName(toolbarGroupVariants(), className)}
      {...props}
    />
  );
}

/** A toolbar button. Stays focusable when disabled. */
export function ToolbarButton({ size, className, ...props }: ToolbarButtonProps) {
  return (
    <BaseToolbar.Button
      data-slot="toolbar-button"
      className={composeClassName(toolbarButtonVariants({ size }), className)}
      {...props}
    />
  );
}

/** A link styled like a toolbar button. Use `render={<Link href="…" />}` for client-side routing. */
export function ToolbarLink({ size, className, ...props }: ToolbarLinkProps) {
  return (
    <BaseToolbar.Link
      data-slot="toolbar-link"
      className={composeClassName(toolbarButtonVariants({ size }), className)}
      {...props}
    />
  );
}

/** Divider between toolbar items, perpendicular to the toolbar. */
export function ToolbarSeparator({
  className,
  ...props
}: ToolbarSeparatorProps) {
  return (
    <BaseToolbar.Separator
      data-slot="toolbar-separator"
      className={composeClassName(toolbarSeparatorVariants(), className)}
      {...props}
    />
  );
}

/** A text input that joins the toolbar's arrow-key navigation. Give it an `aria-label`. */
export function ToolbarInput({ className, ...props }: ToolbarInputProps) {
  return (
    <BaseToolbar.Input
      data-slot="toolbar-input"
      className={composeClassName(toolbarInputVariants(), className)}
      {...props}
    />
  );
}
