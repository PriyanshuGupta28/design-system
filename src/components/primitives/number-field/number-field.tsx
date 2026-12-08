"use client";

import { NumberField as BaseNumberField } from "@base-ui/react/number-field";
import { createContext, useContext } from "react";

import { ChevronsLeftRightIcon, MinusIcon, PlusIcon } from "@/icons";
import { composeClassName } from "@/lib/utils";

import type {
  NumberFieldDecrementProps,
  NumberFieldGroupProps,
  NumberFieldIncrementProps,
  NumberFieldInputProps,
  NumberFieldProps,
  NumberFieldScrubAreaCursorProps,
  NumberFieldScrubAreaProps,
  NumberFieldSize,
} from "./number-field.types";
import {
  numberFieldGroupVariants,
  numberFieldInputVariants,
  numberFieldScrubAreaCursorVariants,
  numberFieldScrubAreaVariants,
  numberFieldStepperVariants,
  numberFieldVariants,
} from "./number-field.variants";

const NumberFieldSizeContext = createContext<NumberFieldSize>("md");

/**
 * A numeric input with steppers, keyboard/wheel stepping and locale formatting.
 * Built on Base UI NumberField. `size` (sm | md | lg) matches Input and Button.
 *
 * @example
 * <Field name="quantity">
 *   <FieldLabel>Quantity</FieldLabel>
 *   <NumberField defaultValue={1} min={0} size="sm">
 *     <NumberFieldGroup>
 *       <NumberFieldDecrement />
 *       <NumberFieldInput />
 *       <NumberFieldIncrement />
 *     </NumberFieldGroup>
 *   </NumberField>
 * </Field>
 */
export function NumberField({
  size,
  className,
  ...props
}: NumberFieldProps) {
  return (
    <NumberFieldSizeContext value={size ?? "md"}>
      <BaseNumberField.Root
        data-slot="number-field"
        className={composeClassName(numberFieldVariants(), className)}
        {...props}
      />
    </NumberFieldSizeContext>
  );
}

/** The bordered box holding the input and the steppers. */
export function NumberFieldGroup({ className, ...props }: NumberFieldGroupProps) {
  const size = useContext(NumberFieldSizeContext);

  return (
    <BaseNumberField.Group
      data-slot="number-field-group"
      className={composeClassName(numberFieldGroupVariants({ size }), className)}
      {...props}
    />
  );
}

/** The text input. Labelled by `FieldLabel` when inside a `Field`. */
export function NumberFieldInput({ className, ...props }: NumberFieldInputProps) {
  const size = useContext(NumberFieldSizeContext);

  return (
    <BaseNumberField.Input
      data-slot="number-field-input"
      className={composeClassName(numberFieldInputVariants({ size }), className)}
      {...props}
    />
  );
}

/** Decreases the value by `step`. Renders a minus icon unless given children. */
export function NumberFieldDecrement({
  className,
  children = <MinusIcon />,
  ...props
}: NumberFieldDecrementProps) {
  return (
    <BaseNumberField.Decrement
      data-slot="number-field-decrement"
      className={composeClassName(
        numberFieldStepperVariants({ direction: "decrement" }),
        className,
      )}
      {...props}
    >
      {children}
    </BaseNumberField.Decrement>
  );
}

/** Increases the value by `step`. Renders a plus icon unless given children. */
export function NumberFieldIncrement({
  className,
  children = <PlusIcon />,
  ...props
}: NumberFieldIncrementProps) {
  return (
    <BaseNumberField.Increment
      data-slot="number-field-increment"
      className={composeClassName(
        numberFieldStepperVariants({ direction: "increment" }),
        className,
      )}
      {...props}
    >
      {children}
    </BaseNumberField.Increment>
  );
}

/** Drag horizontally over this area (usually the label) to change the value. */
export function NumberFieldScrubArea({
  className,
  ...props
}: NumberFieldScrubAreaProps) {
  return (
    <BaseNumberField.ScrubArea
      data-slot="number-field-scrub-area"
      className={composeClassName(numberFieldScrubAreaVariants(), className)}
      {...props}
    />
  );
}

/** Virtual cursor shown while scrubbing (pointer lock). Place inside `NumberFieldScrubArea`. */
export function NumberFieldScrubAreaCursor({
  className,
  children = <ChevronsLeftRightIcon />,
  ...props
}: NumberFieldScrubAreaCursorProps) {
  return (
    <BaseNumberField.ScrubAreaCursor
      data-slot="number-field-scrub-area-cursor"
      className={composeClassName(
        numberFieldScrubAreaCursorVariants(),
        className,
      )}
      {...props}
    >
      {children}
    </BaseNumberField.ScrubAreaCursor>
  );
}
