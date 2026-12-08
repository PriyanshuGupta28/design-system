import type { Input as BaseInput } from "@base-ui/react/input";

import type { VariantProps } from "@/lib/utils";

import type { inputVariants } from "./input.variants";

export type InputVariantProps = VariantProps<typeof inputVariants>;

/** The native `size` attribute is replaced by our `size` variant. */
export interface InputProps
  extends Omit<BaseInput.Props, "size">,
    InputVariantProps {}
