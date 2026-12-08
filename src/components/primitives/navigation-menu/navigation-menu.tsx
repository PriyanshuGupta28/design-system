import { NavigationMenu as BaseNavigationMenu } from "@base-ui/react/navigation-menu";

import { ChevronDownIcon } from "@/icons";
import { composeClassName } from "@/lib/utils";

import type {
  NavigationMenuContentProps,
  NavigationMenuIconProps,
  NavigationMenuItemProps,
  NavigationMenuLinkProps,
  NavigationMenuListProps,
  NavigationMenuProps,
  NavigationMenuTriggerProps,
  NavigationMenuViewportProps,
} from "./navigation-menu.types";
import {
  navigationMenuContentVariants,
  navigationMenuIconVariants,
  navigationMenuLinkVariants,
  navigationMenuListVariants,
  navigationMenuPopupVariants,
  navigationMenuPositionerVariants,
  navigationMenuTriggerVariants,
  navigationMenuVariants,
  navigationMenuViewportVariants,
} from "./navigation-menu.variants";

/**
 * Site navigation whose items reveal rich panels on hover or click. Built on
 * Base UI NavigationMenu (renders a `<nav>`; give it an `aria-label`).
 * Render one `NavigationMenuViewport` after the list: every item's
 * `NavigationMenuContent` is shown inside it.
 *
 * @example
 * <NavigationMenu aria-label="Main">
 *   <NavigationMenuList>
 *     <NavigationMenuItem>
 *       <NavigationMenuTrigger>
 *         Docs <NavigationMenuIcon />
 *       </NavigationMenuTrigger>
 *       <NavigationMenuContent>
 *         <NavigationMenuLink render={<Link href="/docs" />}>Getting started</NavigationMenuLink>
 *       </NavigationMenuContent>
 *     </NavigationMenuItem>
 *     <NavigationMenuItem>
 *       <NavigationMenuLink render={<Link href="/blog" />}>Blog</NavigationMenuLink>
 *     </NavigationMenuItem>
 *   </NavigationMenuList>
 *   <NavigationMenuViewport />
 * </NavigationMenu>
 */
export function NavigationMenu({ className, ...props }: NavigationMenuProps) {
  return (
    <BaseNavigationMenu.Root
      data-slot="navigation-menu"
      className={composeClassName(navigationMenuVariants(), className)}
      {...props}
    />
  );
}

/** The `<ul>` of top-level items. */
export function NavigationMenuList({
  className,
  ...props
}: NavigationMenuListProps) {
  return (
    <BaseNavigationMenu.List
      data-slot="navigation-menu-list"
      className={composeClassName(navigationMenuListVariants(), className)}
      {...props}
    />
  );
}

/** One `<li>`: a trigger + content pair, or a single link. */
export function NavigationMenuItem(props: NavigationMenuItemProps) {
  return (
    <BaseNavigationMenu.Item data-slot="navigation-menu-item" {...props} />
  );
}

/** Reveals the item's content on hover or click. Add a `NavigationMenuIcon` inside. */
export function NavigationMenuTrigger({
  className,
  ...props
}: NavigationMenuTriggerProps) {
  return (
    <BaseNavigationMenu.Trigger
      data-slot="navigation-menu-trigger"
      className={composeClassName(navigationMenuTriggerVariants(), className)}
      {...props}
    />
  );
}

/** Chevron that flips while the item is open. Defaults to `ChevronDownIcon`. */
export function NavigationMenuIcon({
  className,
  children = <ChevronDownIcon />,
  ...props
}: NavigationMenuIconProps) {
  return (
    <BaseNavigationMenu.Icon
      data-slot="navigation-menu-icon"
      className={composeClassName(navigationMenuIconVariants(), className)}
      {...props}
    >
      {children}
    </BaseNavigationMenu.Icon>
  );
}

/** The item's panel, shown in `NavigationMenuViewport` while the item is active. */
export function NavigationMenuContent({
  className,
  ...props
}: NavigationMenuContentProps) {
  return (
    <BaseNavigationMenu.Content
      data-slot="navigation-menu-content"
      className={composeClassName(navigationMenuContentVariants(), className)}
      {...props}
    />
  );
}

/** A navigation link. Use `render={<Link href="…" />}` for client-side routing and `active` for the current page. */
export function NavigationMenuLink({
  className,
  ...props
}: NavigationMenuLinkProps) {
  return (
    <BaseNavigationMenu.Link
      data-slot="navigation-menu-link"
      className={composeClassName(navigationMenuLinkVariants(), className)}
      {...props}
    />
  );
}

/**
 * Portal + positioner + popup + viewport where the active content appears.
 * Render once per `NavigationMenu`, after the list. Accepts positioning props.
 */
export function NavigationMenuViewport({
  side,
  align,
  sideOffset = 8,
  alignOffset,
  collisionAvoidance,
  collisionPadding,
  sticky,
  positionMethod,
  className,
  ...props
}: NavigationMenuViewportProps) {
  return (
    <BaseNavigationMenu.Portal>
      <BaseNavigationMenu.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        collisionAvoidance={collisionAvoidance}
        collisionPadding={collisionPadding}
        sticky={sticky}
        positionMethod={positionMethod}
        className={navigationMenuPositionerVariants()}
      >
        <BaseNavigationMenu.Popup
          data-slot="navigation-menu-popup"
          className={composeClassName(navigationMenuPopupVariants(), className)}
          {...props}
        >
          <BaseNavigationMenu.Viewport
            data-slot="navigation-menu-viewport"
            className={navigationMenuViewportVariants()}
          />
        </BaseNavigationMenu.Popup>
      </BaseNavigationMenu.Positioner>
    </BaseNavigationMenu.Portal>
  );
}
