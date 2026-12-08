import type { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";

/** Positioner props forwarded by `PreviewCardContent`. */
export type PreviewCardPositionProps = Pick<
  BasePreviewCard.Positioner.Props,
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

export type PreviewCardProps = BasePreviewCard.Root.Props;
export type PreviewCardTriggerProps = BasePreviewCard.Trigger.Props;
export interface PreviewCardContentProps
  extends BasePreviewCard.Popup.Props,
    PreviewCardPositionProps {}
