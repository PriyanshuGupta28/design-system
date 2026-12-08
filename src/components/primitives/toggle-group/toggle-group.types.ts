import type { Toggle as BaseToggle } from "@base-ui/react/toggle";
import type { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group";

import type { VariantProps } from "@/lib/utils";

import type { toggleGroupItemVariants } from "./toggle-group.variants";

export type ToggleGroupProps = BaseToggleGroup.Props;

export type ToggleGroupItemVariantProps = VariantProps<
  typeof toggleGroupItemVariants
>;

export interface ToggleGroupItemProps
  extends BaseToggle.Props,
    ToggleGroupItemVariantProps {}
