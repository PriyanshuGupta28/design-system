import type { ContextMenu as BaseContextMenu } from "@base-ui/react/context-menu";

import type { VariantProps } from "@/lib/utils";

import type { contextMenuItemVariants } from "./context-menu.variants";

/** Positioner props forwarded by `ContextMenuContent` and `ContextMenuSubmenuContent`. */
export type ContextMenuPositionProps = Pick<
  BaseContextMenu.Positioner.Props,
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

export type ContextMenuProps = BaseContextMenu.Root.Props;
export type ContextMenuTriggerProps = BaseContextMenu.Trigger.Props;
export interface ContextMenuContentProps
  extends BaseContextMenu.Popup.Props,
    ContextMenuPositionProps {}
export type ContextMenuItemVariantProps = VariantProps<typeof contextMenuItemVariants>;

export interface ContextMenuItemProps
  extends BaseContextMenu.Item.Props,
    ContextMenuItemVariantProps {}
export type ContextMenuLinkItemProps = BaseContextMenu.LinkItem.Props;
export type ContextMenuGroupProps = BaseContextMenu.Group.Props;
export type ContextMenuGroupLabelProps = BaseContextMenu.GroupLabel.Props;
export type ContextMenuSeparatorProps = BaseContextMenu.Separator.Props;
export type ContextMenuCheckboxItemProps = BaseContextMenu.CheckboxItem.Props;
export type ContextMenuRadioGroupProps = BaseContextMenu.RadioGroup.Props;
export type ContextMenuRadioItemProps = BaseContextMenu.RadioItem.Props;
export type ContextMenuSubmenuProps = BaseContextMenu.SubmenuRoot.Props;
export type ContextMenuSubmenuTriggerProps =
  BaseContextMenu.SubmenuTrigger.Props;
export interface ContextMenuSubmenuContentProps
  extends BaseContextMenu.Popup.Props,
    ContextMenuPositionProps {}
