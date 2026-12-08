import { useId } from "react";
import { Input } from "@/blueprints/ui/input";
import { Label } from "@/blueprints/ui/label";

export default function Input18() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Field with attached suffix</Label>
      <div className="flex rounded-md shadow-xs">
        <Input
          className="-me-px rounded-e-none shadow-none"
          id={id}
          placeholder="fieldnote"
          type="text"
        />
        <span className="-z-10 inline-flex items-center rounded-e-md border border-input bg-background px-3 text-muted-foreground text-sm">
          .com
        </span>
      </div>
    </div>
  );
}
