import { Fieldset as BaseFieldset } from "@base-ui/react/fieldset";

import { composeClassName } from "@/lib/utils";

import type { FieldsetLegendProps, FieldsetProps } from "./fieldset.types";
import { fieldsetLegendVariants, fieldsetVariants } from "./fieldset.variants";

/**
 * Groups related controls under one legend. Built on Base UI Fieldset.
 * For checkbox and radio groups, render the group through it inside a `Field`.
 *
 * @example
 * <Field name="storage">
 *   <Fieldset render={<RadioGroup defaultValue="ssd" />}>
 *     <FieldsetLegend>Storage type</FieldsetLegend>
 *     <FieldItem>
 *       <FieldLabel><RadioGroupItem value="ssd" />SSD</FieldLabel>
 *     </FieldItem>
 *   </Fieldset>
 * </Field>
 */
export function Fieldset({ className, ...props }: FieldsetProps) {
  return (
    <BaseFieldset.Root
      data-slot="fieldset"
      className={composeClassName(fieldsetVariants(), className)}
      {...props}
    />
  );
}

/** Accessible name of the fieldset. */
export function FieldsetLegend({ className, ...props }: FieldsetLegendProps) {
  return (
    <BaseFieldset.Legend
      data-slot="fieldset-legend"
      className={composeClassName(fieldsetLegendVariants(), className)}
      {...props}
    />
  );
}
