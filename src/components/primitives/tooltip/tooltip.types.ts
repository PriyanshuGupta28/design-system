import type { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";

/** Positioner props forwarded by `TooltipContent`. */
export type TooltipPositionProps = Pick<
  BaseTooltip.Positioner.Props,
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

export type TooltipProviderProps = BaseTooltip.Provider.Props;
export type TooltipProps = BaseTooltip.Root.Props;
export type TooltipTriggerProps = BaseTooltip.Trigger.Props;
export interface TooltipContentProps
  extends BaseTooltip.Popup.Props,
    TooltipPositionProps {}
