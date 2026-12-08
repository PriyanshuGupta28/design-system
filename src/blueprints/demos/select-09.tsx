import { useId } from "react";
import { Label } from "@/blueprints/ui/label";
import { SelectNative } from "@/blueprints/ui/select-native";

export default function Select09() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Native dropdown with hint text</Label>
      <SelectNative id={id}>
        <option value="1">Birch</option>
        <option value="2">Cedar</option>
        <option value="3">Maple</option>
        <option value="4">Willow</option>
      </SelectNative>
      <p
        aria-live="polite"
        className="mt-2 text-muted-foreground text-xs"
        role="region"
      >
        Which tree would you plant first?
      </p>
    </div>
  );
}
