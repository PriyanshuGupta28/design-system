import {
  popupAnimation,
  popupItem,
  popupLabel,
  popupList,
  popupSeparator,
  popupSurface,
} from "@/lib/recipes";
import { createVariants } from "@/lib/utils";

/** The floating panel (root context menu and submenus). */
export const contextMenuContentVariants = createVariants({
  base: `${popupSurface} ${popupAnimation} ${popupList} min-w-32`,
  variants: {},
});

/**
 * Every row: Item, LinkItem, CheckboxItem, RadioItem, SubmenuTrigger.
 * `tone: "danger"` marks destructive actions (overrides popupItem's highlight).
 */
export const contextMenuItemVariants = createVariants({
  base: popupItem,
  variants: {
    tone: {
      neutral: "",
      danger:
        "text-danger data-highlighted:bg-danger-solid data-highlighted:bg-danger-sheen data-highlighted:text-danger-foreground",
    },
  },
  defaultVariants: { tone: "neutral" },
});

/** SubmenuTrigger stays tinted while its submenu is open. */
export const contextMenuSubmenuTriggerVariants = createVariants({
  base: `${popupItem} data-popup-open:bg-muted`,
  variants: {},
});

/** Fixed-width gutter holding the check / radio indicator, so labels don't shift. */
export const contextMenuItemIndicatorVariants = createVariants({
  base: "inline-flex size-4 shrink-0 items-center justify-center",
  variants: {},
});

export const contextMenuGroupLabelVariants = createVariants({
  base: popupLabel,
  variants: {},
});

export const contextMenuSeparatorVariants = createVariants({
  base: popupSeparator,
  variants: {},
});
