"use client";

import { OTPField as BaseOtpField } from "@base-ui/react/otp-field";
import { createContext, useContext } from "react";

import { composeClassName } from "@/lib/utils";

import type {
  OtpFieldInputProps,
  OtpFieldProps,
  OtpFieldSeparatorProps,
  OtpFieldSize,
} from "./otp-field.types";
import {
  otpFieldInputVariants,
  otpFieldSeparatorVariants,
  otpFieldVariants,
} from "./otp-field.variants";

const OtpFieldSizeContext = createContext<OtpFieldSize>("md");

/**
 * A one-time-code input split into `length` single-character slots, with
 * paste, auto-advance and completion handling. Built on Base UI OTPField.
 * Render one `OtpFieldInput` per character; give every slot after the first an
 * `aria-label` ("Character 2 of 6"…), the first one takes the field label.
 *
 * @example
 * <Field name="code">
 *   <FieldLabel>Verification code</FieldLabel>
 *   <OtpField length={6}>
 *     {Array.from({ length: 6 }, (_, i) => (
 *       <OtpFieldInput key={i} aria-label={i ? `Character ${i + 1} of 6` : undefined} />
 *     ))}
 *   </OtpField>
 *   <FieldError />
 * </Field>
 */
export function OtpField({ size, className, ...props }: OtpFieldProps) {
  return (
    <OtpFieldSizeContext value={size ?? "md"}>
      <BaseOtpField.Root
        data-slot="otp-field"
        className={composeClassName(otpFieldVariants(), className)}
        {...props}
      />
    </OtpFieldSizeContext>
  );
}

/** One character slot. Sized by the parent `OtpField`. */
export function OtpFieldInput({ className, ...props }: OtpFieldInputProps) {
  const size = useContext(OtpFieldSizeContext);

  return (
    <BaseOtpField.Input
      data-slot="otp-field-input"
      className={composeClassName(otpFieldInputVariants({ size }), className)}
      {...props}
    />
  );
}

/** Visual divider between groups of slots (e.g. 3 + 3). */
export function OtpFieldSeparator({
  className,
  ...props
}: OtpFieldSeparatorProps) {
  return (
    <BaseOtpField.Separator
      data-slot="otp-field-separator"
      className={composeClassName(otpFieldSeparatorVariants(), className)}
      {...props}
    />
  );
}
