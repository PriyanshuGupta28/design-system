import { useId } from "react";
import { Input } from "@/blueprints/ui/input";
import { Label } from "@/blueprints/ui/label";

export default function Input14() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Field with leading prefix</Label>
      <div className="relative">
        <Input
          className="peer ps-16"
          id={id}
          placeholder="fieldnote.app"
          type="text"
        />
        <span className="pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 text-muted-foreground text-sm peer-disabled:opacity-50">
          https://
        </span>
      </div>
    </div>
  );
}
