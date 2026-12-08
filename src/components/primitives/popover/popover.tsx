import { Popover as BasePopover } from "@base-ui/react/popover";

import { popupPositioner } from "@/lib/recipes";
import { composeClassName } from "@/lib/utils";

import type {
  PopoverCloseProps,
  PopoverContentProps,
  PopoverDescriptionProps,
  PopoverProps,
  PopoverTitleProps,
  PopoverTriggerProps,
} from "./popover.types";
import {
  popoverContentVariants,
  popoverDescriptionVariants,
  popoverTitleVariants,
} from "./popover.variants";

/**
 * An interactive panel anchored to its trigger. Built on Base UI Popover.
 * For an info icon that opens on hover, set `openOnHover` on the trigger.
 *
 * @example
 * <Popover>
 *   <PopoverTrigger render={<Button variant="outline" />}>Details</PopoverTrigger>
 *   <PopoverContent side="bottom" align="start">
 *     <PopoverTitle>Shipping</PopoverTitle>
 *     <PopoverDescription>Arrives in 2–3 business days.</PopoverDescription>
 *   </PopoverContent>
 * </Popover>
 */
export function Popover(props: PopoverProps) {
  return <BasePopover.Root {...props} />;
}

/** Opens the popover. Compose with `Button` via `render`. */
export function PopoverTrigger(props: PopoverTriggerProps) {
  return <BasePopover.Trigger data-slot="popover-trigger" {...props} />;
}

/** Portal + positioner + floating panel. Accepts positioning props (`side`, `align`, offsets). */
export function PopoverContent({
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
}: PopoverContentProps) {
  return (
    <BasePopover.Portal>
      <BasePopover.Positioner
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
        <BasePopover.Popup
          data-slot="popover-content"
          className={composeClassName(popoverContentVariants(), className)}
          {...props}
        />
      </BasePopover.Positioner>
    </BasePopover.Portal>
  );
}

/** Heading that labels the popover. */
export function PopoverTitle({ className, ...props }: PopoverTitleProps) {
  return (
    <BasePopover.Title
      data-slot="popover-title"
      className={composeClassName(popoverTitleVariants(), className)}
      {...props}
    />
  );
}

/** Supporting text, announced with the title. */
export function PopoverDescription({
  className,
  ...props
}: PopoverDescriptionProps) {
  return (
    <BasePopover.Description
      data-slot="popover-description"
      className={composeClassName(popoverDescriptionVariants(), className)}
      {...props}
    />
  );
}

/** Closes the popover. Compose with `Button` via `render`. */
export function PopoverClose(props: PopoverCloseProps) {
  return <BasePopover.Close data-slot="popover-close" {...props} />;
}
