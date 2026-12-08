import type { Menu as BaseMenu } from "@base-ui/react/menu";

import type { VariantProps } from "@/lib/utils";

import type { menuItemVariants } from "./menu.variants";

/** Positioner props forwarded by `MenuContent` and `MenuSubmenuContent`. */
export type MenuPositionProps = Pick<
  BaseMenu.Positioner.Props,
  | "side"
  | "align"
  | "sideOffset"
  | "alignOffset"
  | "anchor"
  | "collisionAvoidance"
  | "collisionPadding"
  | "sticky"
  | "positionMethod"
>;

export type MenuProps = BaseMenu.Root.Props;
export type MenuTriggerProps = BaseMenu.Trigger.Props;
export interface MenuContentProps
  extends BaseMenu.Popup.Props,
    MenuPositionProps {}
export type MenuItemVariantProps = VariantProps<typeof menuItemVariants>;

export interface MenuItemProps
  extends BaseMenu.Item.Props,
    MenuItemVariantProps {}
export type MenuLinkItemProps = BaseMenu.LinkItem.Props;
export type MenuGroupProps = BaseMenu.Group.Props;
export type MenuGroupLabelProps = BaseMenu.GroupLabel.Props;
export type MenuSeparatorProps = BaseMenu.Separator.Props;
export type MenuCheckboxItemProps = BaseMenu.CheckboxItem.Props;
export type MenuRadioGroupProps = BaseMenu.RadioGroup.Props;
export type MenuRadioItemProps = BaseMenu.RadioItem.Props;
export type MenuSubmenuProps = BaseMenu.SubmenuRoot.Props;
export type MenuSubmenuTriggerProps = BaseMenu.SubmenuTrigger.Props;
export interface MenuSubmenuContentProps
  extends BaseMenu.Popup.Props,
    MenuPositionProps {}
/** Handle that links a `Menu` to triggers rendered outside it. */
export type MenuHandle<Payload = unknown> = BaseMenu.Handle<Payload>;
