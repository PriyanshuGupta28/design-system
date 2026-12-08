import { useId } from "react";
import { Label } from "@/blueprints/ui/label";
import { Textarea } from "@/blueprints/ui/textarea";

export default function Textarea09() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Text area with a problem</Label>
      <Textarea
        aria-invalid
        defaultValue="Hi there"
        id={id}
        placeholder="Share a quick thought"
      />
      <p
        aria-live="polite"
        className="mt-2 text-destructive text-xs"
        role="alert"
      >
        Write at least 10 characters before sending
      </p>
    </div>
  );
}
