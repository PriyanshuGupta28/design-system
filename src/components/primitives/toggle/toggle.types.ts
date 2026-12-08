import type { Toggle as BaseToggle } from "@base-ui/react/toggle";

import type { VariantProps } from "@/lib/utils";

import type { toggleVariants } from "./toggle.variants";

export type ToggleVariantProps = VariantProps<typeof toggleVariants>;

export interface ToggleProps extends BaseToggle.Props, ToggleVariantProps {}
