import { useId } from "react";
import { Checkbox } from "@/blueprints/ui/checkbox";
import { Label } from "@/blueprints/ui/label";

export default function Checkbox08() {
  const id = useId();
  return (
    <div className="flex items-center gap-2">
      <Checkbox defaultChecked id={id} />
      <Label className="peer-data-checked:line-through" htmlFor={id}>
        Water the plants
      </Label>
    </div>
  );
}
