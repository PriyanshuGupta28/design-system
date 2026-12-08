import type { Form as BaseForm } from "@base-ui/react/form";

export type FormValues = BaseForm.Values;

export type FormProps<Values extends Record<string, unknown> = FormValues> =
  BaseForm.Props<Values>;
