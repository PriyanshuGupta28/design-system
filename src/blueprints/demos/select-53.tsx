import { useId } from "react";
import { Label } from "@/blueprints/ui/label";
import { SelectNative } from "@/blueprints/ui/select-native";

export default function Select53() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Native multi-pick list</Label>
      <div className="overflow-hidden rounded-md border border-input">
        <SelectNative className="rounded-none border-none" id={id} multiple>
          <option value="1">Birch</option>
          <option value="2">Cedar</option>
          <option value="3">Maple</option>
          <option value="4">Willow</option>
          <option value="5">Alder</option>
          <option value="6">Hazel</option>
        </SelectNative>
      </div>
    </div>
  );
}
