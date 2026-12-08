import { useId } from "react";
import { Label } from "@/blueprints/ui/label";
import { SelectNative } from "@/blueprints/ui/select-native";

export default function Select10() {
  const id = useId();
  return (
    <div className="[--ring:var(--color-indigo-300)] in-[.dark]:[--ring:var(--color-indigo-900)] *:not-first:mt-2">
      <Label htmlFor={id}>Native dropdown, tinted outline</Label>
      <SelectNative id={id}>
        <option value="1">Birch</option>
        <option value="2">Cedar</option>
        <option value="3">Maple</option>
        <option value="4">Willow</option>
      </SelectNative>
    </div>
  );
}
