import { Toggle as BaseToggle } from "@base-ui/react/toggle";
import { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group";

import { composeClassName } from "@/lib/utils";

import type {
  ToggleGroupItemProps,
  ToggleGroupProps,
} from "./toggle-group.types";
import {
  toggleGroupItemVariants,
  toggleGroupVariants,
} from "./toggle-group.variants";

/**
 * A set of pressable toggles; single selection by default, `multiple` for many.
 * Built on Base UI ToggleGroup. `value` is always an array.
 * Always give the group an `aria-label` and icon-only items an `aria-label`.
 *
 * @example
 * <ToggleGroup aria-label="Alignment" defaultValue={["left"]}>
 *   <ToggleGroupItem value="left">Left</ToggleGroupItem>
 *   <ToggleGroupItem value="right">Right</ToggleGroupItem>
 * </ToggleGroup>
 */
export function ToggleGroup({ className, ...props }: ToggleGroupProps) {
  return (
    <BaseToggleGroup
      data-slot="toggle-group"
      className={composeClassName(toggleGroupVariants(), className)}
      {...props}
    />
  );
}

/** One option inside a `ToggleGroup`. */
export function ToggleGroupItem({
  size,
  className,
  ...props
}: ToggleGroupItemProps) {
  return (
    <BaseToggle
      data-slot="toggle-group-item"
      className={composeClassName(toggleGroupItemVariants({ size }), className)}
      {...props}
    />
  );
}
