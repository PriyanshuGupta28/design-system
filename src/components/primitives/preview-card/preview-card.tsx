import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";

import { popupPositioner } from "@/lib/recipes";
import { composeClassName } from "@/lib/utils";

import type {
  PreviewCardContentProps,
  PreviewCardProps,
  PreviewCardTriggerProps,
} from "./preview-card.types";
import { previewCardContentVariants } from "./preview-card.variants";

/**
 * A preview of a link's destination, shown when the link is hovered or
 * focused. Built on Base UI PreviewCard. The trigger is a real `<a>`, so the
 * link still works without the card.
 *
 * @example
 * <PreviewCard>
 *   <PreviewCardTrigger href="/docs/tokens">design tokens</PreviewCardTrigger>
 *   <PreviewCardContent>
 *     <p className="text-sm">Named values for colour, radius, shadow and motion.</p>
 *   </PreviewCardContent>
 * </PreviewCard>
 */
export function PreviewCard(props: PreviewCardProps) {
  return <BasePreviewCard.Root {...props} />;
}

/** The link that opens the card. Renders an `<a>`; style it like any link. */
export function PreviewCardTrigger(props: PreviewCardTriggerProps) {
  return <BasePreviewCard.Trigger data-slot="preview-card-trigger" {...props} />;
}

/** Portal + positioner + floating card. Accepts positioning props (`side`, `align`, offsets). */
export function PreviewCardContent({
  side,
  align,
  sideOffset = 8,
  alignOffset,
  anchor,
  collisionAvoidance,
  collisionPadding,
  sticky,
  positionMethod,
  className,
  ...props
}: PreviewCardContentProps) {
  return (
    <BasePreviewCard.Portal>
      <BasePreviewCard.Positioner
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
        <BasePreviewCard.Popup
          data-slot="preview-card-content"
          className={composeClassName(previewCardContentVariants(), className)}
          {...props}
        />
      </BasePreviewCard.Positioner>
    </BasePreviewCard.Portal>
  );
}
