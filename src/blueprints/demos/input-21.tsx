import { useId } from "react";
import { Input } from "@/blueprints/ui/input";
import { Label } from "@/blueprints/ui/label";

export default function Input21() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Attachment picker</Label>
      <Input
        className="items-center p-0 pe-3 file:me-3 file:h-full file:border-0 file:border-e file:border-input file:px-3"
        id={id}
        type="file"
      />
    </div>
  );
}
