import { useId } from "react";
import { Label } from "@/blueprints/ui/label";
import { Switch } from "@/blueprints/ui/switch";

export default function Switch05() {
  const id = useId();
  return (
    <div className="inline-flex items-center gap-2">
      <Switch
        className="h-5 w-8 [&_span]:size-4 data-checked:[&_span]:translate-x-3 data-checked:[&_span]:rtl:-translate-x-3"
        id={id}
      />
      <Label className="sr-only" htmlFor={id}>
        Compact toggle
      </Label>
    </div>
  );
}
