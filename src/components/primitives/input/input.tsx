import { Input as BaseInput } from "@base-ui/react/input";

import { composeClassName } from "@/lib/utils";

import type { InputProps } from "./input.types";
import { inputVariants } from "./input.variants";

/**
 * Single-line text input. Built on Base UI Input, so inside a `Field` it is
 * labelled, described and validated automatically.
 *
 * @example
 * <Field name="name">
 *   <FieldLabel>Name</FieldLabel>
 *   <Input size="sm" placeholder="Ada Lovelace" />
 * </Field>
 */
export function Input({ size, className, ...props }: InputProps) {
  return (
    <BaseInput
      data-slot="input"
      className={composeClassName(inputVariants({ size }), className)}
      {...props}
    />
  );
}
