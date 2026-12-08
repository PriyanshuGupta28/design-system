import type { ScrollArea as BaseScrollArea } from "@base-ui/react/scroll-area";

export type ScrollAreaOrientation = "vertical" | "horizontal" | "both";

export interface ScrollAreaProps extends BaseScrollArea.Root.Props {
  /** Which scrollbars to render. Each only appears when the content overflows. */
  orientation?: ScrollAreaOrientation;
  /** Extra classes for the scrollable viewport. */
  viewportClassName?: string;
}

export type ScrollAreaScrollbarProps = BaseScrollArea.Scrollbar.Props;
