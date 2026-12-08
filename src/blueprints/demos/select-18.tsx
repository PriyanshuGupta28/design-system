import { useId } from "react";
import { SelectNative } from "@/blueprints/ui/select-native";

export default function Select18() {
  const id = useId();
  return (
    <div className="group relative">
      <label
        className="absolute start-1 top-0 z-10 block -translate-y-1/2 bg-background px-2 font-medium text-foreground text-xs group-has-[select:disabled]:opacity-50"
        htmlFor={id}
      >
        Label straddling the border (native)
      </label>
      <SelectNative defaultValue="" id={id}>
        <option disabled value="">
          Pick a tree
        </option>
        <option value="1">Birch</option>
        <option value="2">Cedar</option>
        <option value="3">Maple</option>
        <option value="4">Willow</option>
      </SelectNative>
    </div>
  );
}
