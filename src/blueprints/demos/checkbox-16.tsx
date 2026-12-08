import { useId } from "react";
import { Checkbox } from "@/blueprints/ui/checkbox";
import { Label } from "@/blueprints/ui/label";

export default function Checkbox16() {
  const id = useId();
  return (
    <div className="relative flex w-full items-start gap-2 rounded-md border border-input p-4 shadow-xs outline-none has-data-checked:border-primary/50">
      <Checkbox
        aria-describedby={`${id}-description`}
        className="order-1 after:absolute after:inset-0"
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
          One short line of supporting text.
        </p>
      </div>
    </div>
  );
}
