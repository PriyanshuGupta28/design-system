import type { NavigationMenu as BaseNavigationMenu } from "@base-ui/react/navigation-menu";

/** Positioner props forwarded by `NavigationMenuViewport`. */
export type NavigationMenuPositionProps = Pick<
  BaseNavigationMenu.Positioner.Props,
  | "side"
  | "align"
  | "sideOffset"
  | "alignOffset"
  | "collisionAvoidance"
  | "collisionPadding"
  | "sticky"
  | "positionMethod"
>;

export type NavigationMenuProps = BaseNavigationMenu.Root.Props;
export type NavigationMenuListProps = BaseNavigationMenu.List.Props;
export type NavigationMenuItemProps = BaseNavigationMenu.Item.Props;
export type NavigationMenuTriggerProps = BaseNavigationMenu.Trigger.Props;
export type NavigationMenuIconProps = BaseNavigationMenu.Icon.Props;
export type NavigationMenuContentProps = BaseNavigationMenu.Content.Props;
export type NavigationMenuLinkProps = BaseNavigationMenu.Link.Props;
export interface NavigationMenuViewportProps
  extends Omit<BaseNavigationMenu.Popup.Props, "children">,
    NavigationMenuPositionProps {}
