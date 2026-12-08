import { useId } from "react";
import { Checkbox } from "@/blueprints/ui/checkbox";
import { Label } from "@/blueprints/ui/label";

export default function Checkbox09() {
  const id = useId();
  return (
    <div className="flex items-center gap-2">
      <Checkbox className="rounded-full" defaultChecked id={id} />
      <Label
        className="peer-data-checked:line-throgh relative [--primary:var(--color-emerald-500)] after:absolute after:top-1/2 after:left-0 after:h-px after:w-full after:origin-bottom after:-translate-y-1/2 after:scale-x-0 after:bg-muted-foreground after:transition-transform after:ease-in-out peer-data-checked:text-muted-foreground peer-data-checked:after:origin-bottom peer-data-checked:after:scale-x-100"
        htmlFor={id}
      >
        Book the venue
      </Label>
    </div>
  );
}
