import { ContextMenu as BaseContextMenu } from "@base-ui/react/context-menu";

import { CheckIcon, ChevronRightIcon, CircleIcon } from "@/icons";
import { popupPositioner } from "@/lib/recipes";
import { composeClassName } from "@/lib/utils";

import type {
  ContextMenuCheckboxItemProps,
  ContextMenuContentProps,
  ContextMenuGroupLabelProps,
  ContextMenuGroupProps,
  ContextMenuItemProps,
  ContextMenuLinkItemProps,
  ContextMenuProps,
  ContextMenuRadioGroupProps,
  ContextMenuRadioItemProps,
  ContextMenuSeparatorProps,
  ContextMenuSubmenuContentProps,
  ContextMenuSubmenuProps,
  ContextMenuSubmenuTriggerProps,
  ContextMenuTriggerProps,
} from "./context-menu.types";
import {
  contextMenuContentVariants,
  contextMenuGroupLabelVariants,
  contextMenuItemIndicatorVariants,
  contextMenuItemVariants,
  contextMenuSeparatorVariants,
  contextMenuSubmenuTriggerVariants,
} from "./context-menu.variants";

/**
 * A menu opened by right click or long press on an area. Built on Base UI
 * ContextMenu. Use it as a shortcut only: offer the same actions through a
 * visible control (e.g. a `Menu` button) too.
 *
 * @example
 * <ContextMenu>
 *   <ContextMenuTrigger className="rounded-md border p-8">Right click here</ContextMenuTrigger>
 *   <ContextMenuContent>
 *     <ContextMenuItem onClick={copy}>Copy</ContextMenuItem>
 *     <ContextMenuSeparator />
 *     <ContextMenuItem onClick={remove}>Delete</ContextMenuItem>
 *   </ContextMenuContent>
 * </ContextMenu>
 */
export function ContextMenu(props: ContextMenuProps) {
  return <BaseContextMenu.Root {...props} />;
}

/** The area that opens the menu on right click or long press. Unstyled `<div>`. */
export function ContextMenuTrigger(props: ContextMenuTriggerProps) {
  return (
    <BaseContextMenu.Trigger data-slot="context-menu-trigger" {...props} />
  );
}

/** Portal + positioner + popup list, placed at the pointer. Accepts positioning props. */
export function ContextMenuContent({
  side,
  align,
  sideOffset,
  alignOffset,
  anchor,
  collisionAvoidance,
  collisionPadding,
  sticky,
  positionMethod,
  className,
  ...props
}: ContextMenuContentProps) {
  return (
    <BaseContextMenu.Portal>
      <BaseContextMenu.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        anchor={anchor}
        collisionAvoidance={collisionAvoidance}
        collisionPadding={collisionPadding}
        sticky={sticky}
        positionMethod={positionMethod}
        className={popupPositioner}
      >
        <BaseContextMenu.Popup
          data-slot="context-menu-content"
          className={composeClassName(contextMenuContentVariants(), className)}
          {...props}
        />
      </BaseContextMenu.Positioner>
    </BaseContextMenu.Portal>
  );
}

/** An action row. Closes the menu when clicked. `tone="danger"` for destructive actions. */
export function ContextMenuItem({ tone, className, ...props }: ContextMenuItemProps) {
  return (
    <BaseContextMenu.Item
      data-slot="context-menu-item"
      className={composeClassName(contextMenuItemVariants({ tone }), className)}
      {...props}
    />
  );
}

/** A row that navigates. Use `render={<Link href="…" />}` for client-side routing. */
export function ContextMenuLinkItem({
  className,
  ...props
}: ContextMenuLinkItemProps) {
  return (
    <BaseContextMenu.LinkItem
      data-slot="context-menu-link-item"
      className={composeClassName(contextMenuItemVariants(), className)}
      {...props}
    />
  );
}

/** Groups related rows; label it with `ContextMenuGroupLabel`. */
export function ContextMenuGroup(props: ContextMenuGroupProps) {
  return <BaseContextMenu.Group data-slot="context-menu-group" {...props} />;
}

/** Accessible label of the enclosing `ContextMenuGroup` or `ContextMenuRadioGroup`. */
export function ContextMenuGroupLabel({
  className,
  ...props
}: ContextMenuGroupLabelProps) {
  return (
    <BaseContextMenu.GroupLabel
      data-slot="context-menu-group-label"
      className={composeClassName(contextMenuGroupLabelVariants(), className)}
      {...props}
    />
  );
}

/** Divider between rows. */
export function ContextMenuSeparator({
  className,
  ...props
}: ContextMenuSeparatorProps) {
  return (
    <BaseContextMenu.Separator
      data-slot="context-menu-separator"
      className={composeClassName(contextMenuSeparatorVariants(), className)}
      {...props}
    />
  );
}

/** A row that toggles a setting; shows a check when on. */
export function ContextMenuCheckboxItem({
  className,
  children,
  ...props
}: ContextMenuCheckboxItemProps) {
  return (
    <BaseContextMenu.CheckboxItem
      data-slot="context-menu-checkbox-item"
      className={composeClassName(contextMenuItemVariants(), className)}
      {...props}
    >
      <span className={contextMenuItemIndicatorVariants()}>
        <BaseContextMenu.CheckboxItemIndicator data-slot="context-menu-checkbox-item-indicator">
          <CheckIcon />
        </BaseContextMenu.CheckboxItemIndicator>
      </span>
      {children}
    </BaseContextMenu.CheckboxItem>
  );
}

/** Holds `ContextMenuRadioItem`s; one value is selected (`value`/`defaultValue`/`onValueChange`). */
export function ContextMenuRadioGroup(props: ContextMenuRadioGroupProps) {
  return (
    <BaseContextMenu.RadioGroup data-slot="context-menu-radio-group" {...props} />
  );
}

/** One option of a `ContextMenuRadioGroup`; shows a dot when selected. */
export function ContextMenuRadioItem({
  className,
  children,
  ...props
}: ContextMenuRadioItemProps) {
  return (
    <BaseContextMenu.RadioItem
      data-slot="context-menu-radio-item"
      className={composeClassName(contextMenuItemVariants(), className)}
      {...props}
    >
      <span className={contextMenuItemIndicatorVariants()}>
        <BaseContextMenu.RadioItemIndicator data-slot="context-menu-radio-item-indicator">
          <CircleIcon />
        </BaseContextMenu.RadioItemIndicator>
      </span>
      {children}
    </BaseContextMenu.RadioItem>
  );
}

/** Wraps a nested menu: a `ContextMenuSubmenuTrigger` and a `ContextMenuSubmenuContent`. */
export function ContextMenuSubmenu(props: ContextMenuSubmenuProps) {
  return <BaseContextMenu.SubmenuRoot {...props} />;
}

/** The row that opens a submenu (on hover, click or arrow key). */
export function ContextMenuSubmenuTrigger({
  className,
  children,
  ...props
}: ContextMenuSubmenuTriggerProps) {
  return (
    <BaseContextMenu.SubmenuTrigger
      data-slot="context-menu-submenu-trigger"
      className={composeClassName(
        contextMenuSubmenuTriggerVariants(),
        className,
      )}
      {...props}
    >
      {children}
      <ChevronRightIcon className="ml-auto" />
    </BaseContextMenu.SubmenuTrigger>
  );
}

/** Portal + positioner + popup of a submenu. Opens beside its trigger, first row aligned with it. */
export function ContextMenuSubmenuContent({
  side,
  align,
  sideOffset = 0,
  alignOffset = -5,
  anchor,
  collisionAvoidance,
  collisionPadding,
  sticky,
  positionMethod,
  className,
  ...props
}: ContextMenuSubmenuContentProps) {
  return (
    <BaseContextMenu.Portal>
      <BaseContextMenu.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        anchor={anchor}
        collisionAvoidance={collisionAvoidance}
        collisionPadding={collisionPadding}
        sticky={sticky}
        positionMethod={positionMethod}
        className={popupPositioner}
      >
        <BaseContextMenu.Popup
          data-slot="context-menu-submenu-content"
          className={composeClassName(contextMenuContentVariants(), className)}
          {...props}
        />
      </BaseContextMenu.Positioner>
    </BaseContextMenu.Portal>
  );
}
