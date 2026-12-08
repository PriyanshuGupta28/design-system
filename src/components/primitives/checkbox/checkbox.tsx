import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";

import { CheckIcon, MinusIcon } from "@/icons";
import { cn, composeClassName } from "@/lib/utils";

import type { CheckboxProps } from "./checkbox.types";
import {
  checkboxIndicatorVariants,
  checkboxVariants,
} from "./checkbox.variants";

/**
 * A 16px checkbox with a check (or a dash when `indeterminate`).
 * Built on Base UI Checkbox. Label it with `FieldLabel` or a wrapping `<label>`.
 *
 * @example
 * <Field name="terms">
 *   <FieldLabel>
 *     <Checkbox required />
 *     Accept the terms
 *   </FieldLabel>
 *   <FieldError />
 * </Field>
 */
export function Checkbox({
  className,
  indicatorClassName,
  ...props
}: CheckboxProps) {
  return (
    <BaseCheckbox.Root
      data-slot="checkbox"
      className={composeClassName(checkboxVariants(), className)}
      {...props}
    >
      <BaseCheckbox.Indicator
        data-slot="checkbox-indicator"
        className={cn(checkboxIndicatorVariants(), indicatorClassName)}
      >
        <CheckIcon className="size-3.5 group-data-indeterminate/checkbox-indicator:hidden" />
        <MinusIcon className="hidden size-3.5 group-data-indeterminate/checkbox-indicator:block" />
      </BaseCheckbox.Indicator>
    </BaseCheckbox.Root>
  );
}
