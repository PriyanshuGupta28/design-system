import { useId } from "react";
import { Label } from "@/blueprints/ui/label";
import { SelectNative } from "@/blueprints/ui/select-native";

export default function Select07() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Native dropdown with a prompt</Label>
      <SelectNative defaultValue="" id={id}>
        <option disabled value="">
          Choose how many
        </option>
        <option value="1">Up to 5</option>
        <option value="2">6 to 12</option>
        <option value="3">Over 12</option>
      </SelectNative>
    </div>
  );
}
