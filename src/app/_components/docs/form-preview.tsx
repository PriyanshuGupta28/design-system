import type { ReactNode } from "react";

import { Card, CardContent } from "@/components";
import { cn } from "@/lib/utils";

import { ComponentPreview } from "./component-preview";

interface FormPreviewProps {
  children: ReactNode;
  /** Extra classes for the card, e.g. `max-w-md` for a wider form. */
  className?: string;
}

/**
 * The stage every form-control example uses: one Card on the page colour.
 * The card sets the rhythm, so every form page matches:
 *   - edge to content: `--card-padding` (20px) on all four sides
 *   - between fields:  `--card-padding` (20px)
 *   - inside a field:  label, control, description and error are 8px apart (Field)
 * Put Field/Fieldset/Form children straight in; do not add your own gaps.
 */
export function FormPreview({ children, className }: FormPreviewProps) {
  return (
    <ComponentPreview className="bg-background">
      <Card className={cn("w-full max-w-sm", className)}>
        <CardContent className="gap-(--card-padding)">{children}</CardContent>
      </Card>
    </ComponentPreview>
  );
}
