import { useId } from "react";
import { Input } from "@/blueprints/ui/input";
import { Label } from "@/blueprints/ui/label";

export default function Input06() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Field with a note</Label>
      <Input id={id} placeholder="Your address" type="email" />
      <p
        aria-live="polite"
        className="mt-2 text-muted-foreground text-xs"
        role="region"
      >
        Your address stays private to our team
      </p>
    </div>
  );
}
