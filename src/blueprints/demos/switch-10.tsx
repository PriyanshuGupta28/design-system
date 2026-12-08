import { useId } from "react";
import { Label } from "@/blueprints/ui/label";
import { Switch } from "@/blueprints/ui/switch";

export default function Switch10() {
  const id = useId();
  return (
    <div className="inline-flex items-center gap-2">
      <Switch
        className="data-unchecked:border-input data-unchecked:bg-transparent [&_span]:transition-all data-unchecked:[&_span]:size-4 data-unchecked:[&_span]:translate-x-0.5 data-unchecked:[&_span]:bg-input data-unchecked:[&_span]:shadow-none data-unchecked:[&_span]:rtl:-translate-x-0.5"
        id={id}
      />
      <Label className="sr-only" htmlFor={id}>
        Outlined toggle
      </Label>
    </div>
  );
}
