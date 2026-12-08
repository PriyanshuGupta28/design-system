import { useId } from "react";
import { Input } from "@/blueprints/ui/input";
import { Label } from "@/blueprints/ui/label";
import { SelectNative } from "@/blueprints/ui/select-native";

export default function Select04() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Field with leading protocol picker</Label>
      <div className="flex rounded-md shadow-xs">
        <SelectNative className="w-fit rounded-e-none text-muted-foreground shadow-none hover:text-foreground">
          <option value="https://">https://</option>
          <option value="http://">http://</option>
          <option value="ftp://">ftp://</option>
          <option value="sftp://">sftp://</option>
          <option value="ws://">ws://</option>
          <option value="wss://">wss://</option>
        </SelectNative>
        <Input
          className="-ms-px rounded-s-none shadow-none focus-visible:z-10"
          id={id}
          placeholder="10.0.0.24"
          type="text"
        />
      </div>
    </div>
  );
}
