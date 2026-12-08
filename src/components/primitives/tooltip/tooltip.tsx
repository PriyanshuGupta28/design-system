import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";

import { popupPositioner } from "@/lib/recipes";
import { composeClassName } from "@/lib/utils";

import type {
  TooltipContentProps,
  TooltipProps,
  TooltipProviderProps,
  TooltipTriggerProps,
} from "./tooltip.types";
import { tooltipContentVariants } from "./tooltip.variants";

/** Shares open/close delays across tooltips so moving between triggers opens the next one instantly. */
export function TooltipProvider(props: TooltipProviderProps) {
  return <BaseTooltip.Provider {...props} />;
}

/**
 * A short visual label shown on hover or focus. Built on Base UI Tooltip.
 * Supplementary only: it doesn't open on touch, so never hide essential
 * information in it. Icon-only triggers still need their own `aria-label`.
 *
 * @example
 * <TooltipProvider>
 *   <Tooltip>
 *     <TooltipTrigger render={<Button variant="ghost" size="icon" />} aria-label="Bold">
 *       <BoldIcon />
 *     </TooltipTrigger>
 *     <TooltipContent>Bold (⌘B)</TooltipContent>
 *   </Tooltip>
 * </TooltipProvider>
 */
export function Tooltip(props: TooltipProps) {
  return <BaseTooltip.Root {...props} />;
}

/** Element the tooltip describes. Compose with `Button` via `render`. */
export function TooltipTrigger(props: TooltipTriggerProps) {
  return <BaseTooltip.Trigger data-slot="tooltip-trigger" {...props} />;
}

/** Portal + positioner + label. Accepts positioning props (`side`, `align`, offsets). */
export function TooltipContent({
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
}: TooltipContentProps) {
  return (
    <BaseTooltip.Portal>
      <BaseTooltip.Positioner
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
        <BaseTooltip.Popup
          data-slot="tooltip-content"
          className={composeClassName(tooltipContentVariants(), className)}
          {...props}
        />
      </BaseTooltip.Positioner>
    </BaseTooltip.Portal>
  );
}
