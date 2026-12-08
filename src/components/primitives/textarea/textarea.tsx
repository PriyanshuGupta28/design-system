import { cn } from "@/lib/utils";

import type { TextareaProps } from "./textarea.types";
import { textareaVariants } from "./textarea.variants";

/**
 * A multi-line text field. Shares the Input surface (border, focus ring,
 * invalid and disabled states). Label it with `FieldLabel`; inside a `Field`
 * pass `data-invalid` yourself when you validate manually.
 *
 * @example
 * <Field>
 *   <FieldLabel>Message</FieldLabel>
 *   <Textarea placeholder="Write something…" />
 * </Field>
 */
export function Textarea({ className, ...props }: TextareaProps) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        textareaVariants(),
        "disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-danger",
        className,
      )}
      {...props}
    />
  );
}
