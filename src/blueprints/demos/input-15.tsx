import { useId } from "react";
import { Input } from "@/blueprints/ui/input";
import { Label } from "@/blueprints/ui/label";

export default function Input15() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Field with trailing suffix</Label>
      <div className="relative">
        <Input
          className="peer pe-12"
          id={id}
          placeholder="fieldnote"
          type="text"
        />
        <span className="pointer-events-none absolute inset-y-0 end-0 flex items-center justify-center pe-3 text-muted-foreground text-sm peer-disabled:opacity-50">
          .com
        </span>
      </div>
    </div>
  );
}
