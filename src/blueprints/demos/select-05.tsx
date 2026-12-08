import { useId } from "react";
import { Input } from "@/blueprints/ui/input";
import { Label } from "@/blueprints/ui/label";
import { SelectNative } from "@/blueprints/ui/select-native";

export default function Select05() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Field with trailing suffix picker</Label>
      <div className="flex rounded-md shadow-xs">
        <Input
          className="-me-px rounded-e-none shadow-none focus-visible:z-10"
          id={id}
          placeholder="fieldnote"
          type="text"
        />
        <SelectNative className="w-fit rounded-s-none text-muted-foreground shadow-none hover:text-foreground">
          <option>.io</option>
          <option>.app</option>
          <option>.dev</option>
        </SelectNative>
      </div>
    </div>
  );
}
