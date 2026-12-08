import { CheckboxGroup as BaseCheckboxGroup } from "@base-ui/react/checkbox-group";

import { composeClassName } from "@/lib/utils";

import type { CheckboxGroupProps } from "./checkbox-group.types";
import { checkboxGroupVariants } from "./checkbox-group.variants";

/**
 * Shares an array `value` across several `Checkbox`es (each with a `value`).
 * Built on Base UI CheckboxGroup. Name it with `aria-labelledby`, or render it
 * through a `Fieldset` inside a `Field`.
 *
 * @example
 * <Field name="protocols">
 *   <Fieldset render={<CheckboxGroup defaultValue={["https"]} />}>
 *     <FieldsetLegend>Protocols</FieldsetLegend>
 *     <FieldItem>
 *       <FieldLabel><Checkbox value="https" />HTTPS</FieldLabel>
 *     </FieldItem>
 *   </Fieldset>
 * </Field>
 */
export function CheckboxGroup({ className, ...props }: CheckboxGroupProps) {
  return (
    <BaseCheckboxGroup
      data-slot="checkbox-group"
      className={composeClassName(checkboxGroupVariants(), className)}
      {...props}
    />
  );
}
