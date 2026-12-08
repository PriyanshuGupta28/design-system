import { useId } from "react";
import { Label } from "@/blueprints/ui/label";
import { SelectNative } from "@/blueprints/ui/select-native";

export default function Select11() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Native dropdown in error state</Label>
      <SelectNative aria-invalid id={id}>
        <option value="1">Birch</option>
        <option value="2">Cedar</option>
        <option value="3">Maple</option>
        <option value="4">Willow</option>
      </SelectNative>
      <p
        aria-live="polite"
        className="mt-2 text-destructive text-xs"
        role="alert"
      >
        That choice is not available.
      </p>
    </div>
  );
}
