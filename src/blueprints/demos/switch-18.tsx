import { useId } from "react";
import { Label } from "@/blueprints/ui/label";
import { Switch } from "@/blueprints/ui/switch";

export default function Switch18() {
  const id = useId();
  return (
    <div className="relative flex w-full items-start gap-2 rounded-md border border-input p-4 shadow-xs outline-none has-data-checked:border-primary/50">
      <Switch
        aria-describedby={`${id}-description`}
        className="order-1 h-4 w-6 after:absolute after:inset-0 [&_span]:size-3 data-checked:[&_span]:translate-x-2 data-checked:[&_span]:rtl:-translate-x-2"
        id={id}
      />
      <div className="grid grow gap-2">
        <Label htmlFor={id}>
          Setting{" "}
          <span className="font-normal text-muted-foreground text-xs leading-[inherit]">
            (Hint)
          </span>
        </Label>
        <p className="text-muted-foreground text-xs" id={`${id}-description`}>
          One line that explains this setting.
        </p>
      </div>
    </div>
  );
}
