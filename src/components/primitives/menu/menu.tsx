import { Menu as BaseMenu } from "@base-ui/react/menu";

import { CheckIcon, ChevronRightIcon, CircleIcon } from "@/icons";
import { popupPositioner } from "@/lib/recipes";
import { composeClassName } from "@/lib/utils";

import type {
  MenuCheckboxItemProps,
  MenuContentProps,
  MenuGroupLabelProps,
  MenuGroupProps,
  MenuItemProps,
  MenuLinkItemProps,
  MenuProps,
  MenuRadioGroupProps,
  MenuRadioItemProps,
  MenuSeparatorProps,
  MenuSubmenuContentProps,
  MenuSubmenuProps,
  MenuSubmenuTriggerProps,
  MenuTriggerProps,
} from "./menu.types";
import {
  menuContentVariants,
  menuGroupLabelVariants,
  menuItemIndicatorVariants,
  menuItemVariants,
  menuSeparatorVariants,
  menuSubmenuTriggerVariants,
} from "./menu.variants";

/**
 * A list of actions or options opened from a button. Built on Base UI Menu
 * (roving focus, typeahead, submenus, checkbox and radio items).
 *
 * @example
 * <Menu>
 *   <MenuTrigger render={<Button variant="outline" />}>Options</MenuTrigger>
 *   <MenuContent align="start">
 *     <MenuItem onClick={rename}>Rename</MenuItem>
 *     <MenuSeparator />
 *     <MenuSubmenu>
 *       <MenuSubmenuTrigger>Share</MenuSubmenuTrigger>
 *       <MenuSubmenuContent>
 *         <MenuItem>Email</MenuItem>
 *       </MenuSubmenuContent>
 *     </MenuSubmenu>
 *   </MenuContent>
 * </Menu>
 */
export function Menu(props: MenuProps) {
  return <BaseMenu.Root {...props} />;
}

/** Creates a handle that connects a `Menu` (via `handle`) to `MenuTrigger`s rendered outside it. */
export const createMenuHandle = BaseMenu.createHandle;

/** Opens the menu. Unstyled: compose with `Button` via `render`. */
export function MenuTrigger(props: MenuTriggerProps) {
  return <BaseMenu.Trigger data-slot="menu-trigger" {...props} />;
}

/** Portal + positioner + popup list. Accepts positioning props (`side`, `align`, offsets). */
export function MenuContent({
  side,
  align,
  sideOffset = 4,
  alignOffset,
  anchor,
  collisionAvoidance,
  collisionPadding,
  sticky,
  positionMethod,
  className,
  ...props
}: MenuContentProps) {
  return (
    <BaseMenu.Portal>
      <BaseMenu.Positioner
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
        <BaseMenu.Popup
          data-slot="menu-content"
          className={composeClassName(menuContentVariants(), className)}
          {...props}
        />
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  );
}

/** An action row. Closes the menu when clicked. `tone="danger"` for destructive actions. */
export function MenuItem({ tone, className, ...props }: MenuItemProps) {
  return (
    <BaseMenu.Item
      data-slot="menu-item"
      className={composeClassName(menuItemVariants({ tone }), className)}
      {...props}
    />
  );
}

/** A row that navigates. Use `render={<Link href="…" />}` for client-side routing. */
export function MenuLinkItem({ className, ...props }: MenuLinkItemProps) {
  return (
    <BaseMenu.LinkItem
      data-slot="menu-link-item"
      className={composeClassName(menuItemVariants(), className)}
      {...props}
    />
  );
}

/** Groups related rows; label it with `MenuGroupLabel`. */
export function MenuGroup(props: MenuGroupProps) {
  return <BaseMenu.Group data-slot="menu-group" {...props} />;
}

/** Accessible label of the enclosing `MenuGroup` or `MenuRadioGroup`. */
export function MenuGroupLabel({ className, ...props }: MenuGroupLabelProps) {
  return (
    <BaseMenu.GroupLabel
      data-slot="menu-group-label"
      className={composeClassName(menuGroupLabelVariants(), className)}
      {...props}
    />
  );
}

/** Divider between rows. */
export function MenuSeparator({ className, ...props }: MenuSeparatorProps) {
  return (
    <BaseMenu.Separator
      data-slot="menu-separator"
      className={composeClassName(menuSeparatorVariants(), className)}
      {...props}
    />
  );
}

/** A row that toggles a setting; shows a check when on. */
export function MenuCheckboxItem({
  className,
  children,
  ...props
}: MenuCheckboxItemProps) {
  return (
    <BaseMenu.CheckboxItem
      data-slot="menu-checkbox-item"
      className={composeClassName(menuItemVariants(), className)}
      {...props}
    >
      <span className={menuItemIndicatorVariants()}>
        <BaseMenu.CheckboxItemIndicator data-slot="menu-checkbox-item-indicator">
          <CheckIcon />
        </BaseMenu.CheckboxItemIndicator>
      </span>
      {children}
    </BaseMenu.CheckboxItem>
  );
}

/** Holds `MenuRadioItem`s; one value is selected (`value`/`defaultValue`/`onValueChange`). */
export function MenuRadioGroup(props: MenuRadioGroupProps) {
  return <BaseMenu.RadioGroup data-slot="menu-radio-group" {...props} />;
}

/** One option of a `MenuRadioGroup`; shows a dot when selected. */
export function MenuRadioItem({
  className,
  children,
  ...props
}: MenuRadioItemProps) {
  return (
    <BaseMenu.RadioItem
      data-slot="menu-radio-item"
      className={composeClassName(menuItemVariants(), className)}
      {...props}
    >
      <span className={menuItemIndicatorVariants()}>
        <BaseMenu.RadioItemIndicator data-slot="menu-radio-item-indicator">
          <CircleIcon />
        </BaseMenu.RadioItemIndicator>
      </span>
      {children}
    </BaseMenu.RadioItem>
  );
}

/** Wraps a nested menu: a `MenuSubmenuTrigger` and a `MenuSubmenuContent`. */
export function MenuSubmenu(props: MenuSubmenuProps) {
  return <BaseMenu.SubmenuRoot {...props} />;
}

/** The row that opens a submenu (on hover, click or arrow key). */
export function MenuSubmenuTrigger({
  className,
  children,
  ...props
}: MenuSubmenuTriggerProps) {
  return (
    <BaseMenu.SubmenuTrigger
      data-slot="menu-submenu-trigger"
      className={composeClassName(menuSubmenuTriggerVariants(), className)}
      {...props}
    >
      {children}
      <ChevronRightIcon className="ml-auto" />
    </BaseMenu.SubmenuTrigger>
  );
}

/** Portal + positioner + popup of a submenu. Opens beside its trigger, first row aligned with it. */
export function MenuSubmenuContent({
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
}: MenuSubmenuContentProps) {
  return (
    <BaseMenu.Portal>
      <BaseMenu.Positioner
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
        <BaseMenu.Popup
          data-slot="menu-submenu-content"
          className={composeClassName(menuContentVariants(), className)}
          {...props}
        />
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  );
}
