import { useId } from "react";
import { Label } from "@/blueprints/ui/label";
import { SelectNative } from "@/blueprints/ui/select-native";

export default function Select16() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Native dropdown, grouped choices</Label>
      <SelectNative id={id}>
        <optgroup label="Coastal">
          <option value="1">Birch</option>
          <option value="2">Alder</option>
          <option value="3">Hazel</option>
        </optgroup>
        <optgroup label="Inland">
          <option value="4">Rowan</option>
          <option value="5">Elm</option>
          <option value="6">Ash</option>
        </optgroup>
      </SelectNative>
    </div>
  );
}
