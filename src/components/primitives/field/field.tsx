import { Field as BaseField } from "@base-ui/react/field";

import { composeClassName } from "@/lib/utils";

import type {
  FieldDescriptionProps,
  FieldErrorProps,
  FieldItemProps,
  FieldLabelProps,
  FieldProps,
  FieldValidityProps,
} from "./field.types";
import {
  fieldDescriptionVariants,
  fieldErrorVariants,
  fieldItemVariants,
  fieldLabelVariants,
  fieldVariants,
} from "./field.variants";

/**
 * Groups a label, a control, a description and an error, wiring up ids,
 * `aria-*` and validation. Built on Base UI Field. Give it a `name` inside a `Form`.
 *
 * @example
 * <Field name="email" validate={(value) => (value ? null : "Required")}>
 *   <FieldLabel>Email</FieldLabel>
 *   <Input type="email" required />
 *   <FieldDescription>We never share it.</FieldDescription>
 *   <FieldError />
 * </Field>
 */
export function Field({ className, ...props }: FieldProps) {
  return (
    <BaseField.Root
      data-slot="field"
      className={composeClassName(fieldVariants(), className)}
      {...props}
    />
  );
}

/** Accessible label of the field's control. Can wrap a Checkbox, Radio or Switch. */
export function FieldLabel({ className, ...props }: FieldLabelProps) {
  return (
    <BaseField.Label
      data-slot="field-label"
      className={composeClassName(fieldLabelVariants(), className)}
      {...props}
    />
  );
}

/** Supporting text, linked to the control via `aria-describedby`. */
export function FieldDescription({ className, ...props }: FieldDescriptionProps) {
  return (
    <BaseField.Description
      data-slot="field-description"
      className={composeClassName(fieldDescriptionVariants(), className)}
      {...props}
    />
  );
}

/** Validation message, shown only when the field is invalid (or `match` applies). */
export function FieldError({ className, ...props }: FieldErrorProps) {
  return (
    <BaseField.Error
      data-slot="field-error"
      className={composeClassName(fieldErrorVariants(), className)}
      {...props}
    />
  );
}

/** Wraps one option of a CheckboxGroup or RadioGroup with its own label and description. */
export function FieldItem({ className, ...props }: FieldItemProps) {
  return (
    <BaseField.Item
      data-slot="field-item"
      className={composeClassName(fieldItemVariants(), className)}
      {...props}
    />
  );
}

/** Render-prop access to the field's validity state; renders no element of its own. */
export function FieldValidity(props: FieldValidityProps) {
  return <BaseField.Validity {...props} />;
}
