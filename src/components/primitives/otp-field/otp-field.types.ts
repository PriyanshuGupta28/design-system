import type { OTPField as BaseOtpField } from "@base-ui/react/otp-field";

import type { VariantProps } from "@/lib/utils";

import type { otpFieldInputVariants } from "./otp-field.variants";

export type OtpFieldVariantProps = VariantProps<typeof otpFieldInputVariants>;

export type OtpFieldSize = NonNullable<OtpFieldVariantProps["size"]>;

export interface OtpFieldProps
  extends BaseOtpField.Root.Props,
    OtpFieldVariantProps {}

export type OtpFieldInputProps = BaseOtpField.Input.Props;
export type OtpFieldSeparatorProps = BaseOtpField.Separator.Props;
