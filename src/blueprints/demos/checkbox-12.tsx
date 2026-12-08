import { useId } from "react";
import { Checkbox } from "@/blueprints/ui/checkbox";
import { Label } from "@/blueprints/ui/label";

export default function Checkbox12() {
  const id = useId();
  return (
    <div className="flex items-center justify-between gap-2">
      <Checkbox className="order-1" id={id} />
      <Label htmlFor={id}>Box on the right</Label>
    </div>
  );
}
