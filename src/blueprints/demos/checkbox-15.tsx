import { useId } from "react";
import { Checkbox } from "@/blueprints/ui/checkbox";
import { Label } from "@/blueprints/ui/label";

export default function Checkbox15() {
  const id = useId();
  return (
    <div className="flex items-start gap-2">
      <Checkbox
        aria-describedby={`${id}-description`}
        className="order-1"
        id={id}
      />
      <div className="grid grow gap-2">
        <Label htmlFor={id}>
          Reminders{" "}
          <span className="font-normal text-muted-foreground text-xs leading-[inherit]">
            (weekly)
          </span>
        </Label>
        <p className="text-muted-foreground text-xs" id={`${id}-description`}>
          Pair a tick box with a title and a short note.
        </p>
      </div>
    </div>
  );
}
