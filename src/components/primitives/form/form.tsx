import { Form as BaseForm } from "@base-ui/react/form";

import { composeClassName } from "@/lib/utils";

import type { FormProps, FormValues } from "./form.types";
import { formVariants } from "./form.variants";

/**
 * A native form that validates its `Field`s and shows server `errors` by field name.
 * Built on Base UI Form.
 *
 * @example
 * <Form errors={serverErrors} onFormSubmit={(values) => save(values)}>
 *   <Field name="email">
 *     <FieldLabel>Email</FieldLabel>
 *     <Input type="email" required />
 *     <FieldError />
 *   </Field>
 *   <Button type="submit">Save</Button>
 * </Form>
 */
export function Form<Values extends Record<string, unknown> = FormValues>({
  className,
  ...props
}: FormProps<Values>) {
  return (
    <BaseForm<Values>
      data-slot="form"
      className={composeClassName(formVariants(), className)}
      {...props}
    />
  );
}
