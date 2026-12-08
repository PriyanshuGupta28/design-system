import type { NumberField as BaseNumberField } from "@base-ui/react/number-field";

import type { VariantProps } from "@/lib/utils";

import type { numberFieldGroupVariants } from "./number-field.variants";

export type NumberFieldVariantProps = VariantProps<
  typeof numberFieldGroupVariants
>;

export type NumberFieldSize = NonNullable<NumberFieldVariantProps["size"]>;

export interface NumberFieldProps
  extends BaseNumberField.Root.Props,
    NumberFieldVariantProps {}

export type NumberFieldGroupProps = BaseNumberField.Group.Props;
export type NumberFieldInputProps = BaseNumberField.Input.Props;
export type NumberFieldDecrementProps = BaseNumberField.Decrement.Props;
export type NumberFieldIncrementProps = BaseNumberField.Increment.Props;
export type NumberFieldScrubAreaProps = BaseNumberField.ScrubArea.Props;
export type NumberFieldScrubAreaCursorProps =
  BaseNumberField.ScrubAreaCursor.Props;
