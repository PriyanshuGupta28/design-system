import { ScrollArea as BaseScrollArea } from "@base-ui/react/scroll-area";

import { cn, composeClassName } from "@/lib/utils";

import type {
  ScrollAreaProps,
  ScrollAreaScrollbarProps,
} from "./scroll-area.types";
import {
  scrollAreaScrollbarVariants,
  scrollAreaThumbVariants,
  scrollAreaVariants,
  scrollAreaViewportVariants,
} from "./scroll-area.variants";

/**
 * A scrollable region with themed, auto-hiding scrollbars and native
 * scrolling. Built on Base UI ScrollArea. Give it a height (or max-height).
 *
 * @example
 * <ScrollArea className="h-72 rounded-md border" orientation="both">
 *   {longContent}
 * </ScrollArea>
 */
export function ScrollArea({
  orientation = "vertical",
  className,
  viewportClassName,
  children,
  ...props
}: ScrollAreaProps) {
  return (
    <BaseScrollArea.Root
      data-slot="scroll-area"
      className={composeClassName(scrollAreaVariants(), className)}
      {...props}
    >
      <BaseScrollArea.Viewport
        data-slot="scroll-area-viewport"
        className={cn(scrollAreaViewportVariants(), viewportClassName)}
      >
        <BaseScrollArea.Content data-slot="scroll-area-content">
          {children}
        </BaseScrollArea.Content>
      </BaseScrollArea.Viewport>
      {orientation !== "horizontal" ? (
        <ScrollAreaScrollbar orientation="vertical" />
      ) : null}
      {orientation !== "vertical" ? (
        <ScrollAreaScrollbar orientation="horizontal" />
      ) : null}
      {orientation === "both" ? (
        <BaseScrollArea.Corner data-slot="scroll-area-corner" />
      ) : null}
    </BaseScrollArea.Root>
  );
}

/** A scrollbar with its thumb. `ScrollArea` renders these for you. */
export function ScrollAreaScrollbar({
  orientation = "vertical",
  className,
  ...props
}: ScrollAreaScrollbarProps) {
  return (
    <BaseScrollArea.Scrollbar
      data-slot="scroll-area-scrollbar"
      orientation={orientation}
      className={composeClassName(
        scrollAreaScrollbarVariants({ orientation }),
        className,
      )}
      {...props}
    >
      <BaseScrollArea.Thumb
        data-slot="scroll-area-thumb"
        className={scrollAreaThumbVariants({ orientation })}
      />
    </BaseScrollArea.Scrollbar>
  );
}
