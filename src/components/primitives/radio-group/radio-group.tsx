import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";

import { cn, composeClassName } from "@/lib/utils";

import type {
  RadioGroupItemProps,
  RadioGroupProps,
} from "./radio-group.types";
import {
  radioGroupIndicatorVariants,
  radioGroupItemVariants,
  radioGroupVariants,
} from "./radio-group.variants";

/**
 * A set of mutually exclusive `RadioGroupItem`s. Built on Base UI RadioGroup.
 * Name it with `aria-labelledby`, or render it through a `Fieldset` inside a `Field`.
 *
 * @example
 * <Field name="storage">
 *   <Fieldset render={<RadioGroup defaultValue="ssd" />}>
 *     <FieldsetLegend>Storage type</FieldsetLegend>
 *     <FieldItem>
 *       <FieldLabel><RadioGroupItem value="ssd" />SSD</FieldLabel>
 *     </FieldItem>
 *     <FieldItem>
 *       <FieldLabel><RadioGroupItem value="hdd" />HDD</FieldLabel>
 *     </FieldItem>
 *   </Fieldset>
 * </Field>
 */
export function RadioGroup<Value>({
  className,
  ...props
}: RadioGroupProps<Value>) {
  return (
    <BaseRadioGroup<Value>
      data-slot="radio-group"
      className={composeClassName(radioGroupVariants(), className)}
      {...props}
    />
  );
}

/** One 16px radio button with a dot indicator. Label it with `FieldLabel` or a `<label>`. */
export function RadioGroupItem<Value>({
  className,
  indicatorClassName,
  ...props
}: RadioGroupItemProps<Value>) {
  return (
    <BaseRadio.Root<Value>
      data-slot="radio-group-item"
      className={composeClassName(radioGroupItemVariants(), className)}
      {...props}
    >
      <BaseRadio.Indicator
        data-slot="radio-group-indicator"
        className={cn(radioGroupIndicatorVariants(), indicatorClassName)}
      />
    </BaseRadio.Root>
  );
}
