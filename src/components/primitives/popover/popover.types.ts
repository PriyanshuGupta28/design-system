import type { Popover as BasePopover } from "@base-ui/react/popover";

/** Positioner props forwarded by `PopoverContent`. */
export type PopoverPositionProps = Pick<
  BasePopover.Positioner.Props,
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

export type PopoverProps = BasePopover.Root.Props;
export type PopoverTriggerProps = BasePopover.Trigger.Props;
export interface PopoverContentProps
  extends BasePopover.Popup.Props,
    PopoverPositionProps {}
export type PopoverTitleProps = BasePopover.Title.Props;
export type PopoverDescriptionProps = BasePopover.Description.Props;
export type PopoverCloseProps = BasePopover.Close.Props;
