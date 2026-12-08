import { useId } from "react";
import { Input } from "@/blueprints/ui/input";
import { Label } from "@/blueprints/ui/label";

export default function Input17() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Field with attached prefix</Label>
      <div className="flex rounded-md shadow-xs">
        <span className="-z-10 inline-flex items-center rounded-s-md border border-input bg-background px-3 text-muted-foreground text-sm">
          https://
        </span>
        <Input
          className="-ms-px rounded-s-none shadow-none"
          id={id}
          placeholder="fieldnote.app"
          type="text"
        />
      </div>
    </div>
  );
}
