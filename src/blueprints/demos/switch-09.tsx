import { useId } from "react";
import { Label } from "@/blueprints/ui/label";
import { Switch } from "@/blueprints/ui/switch";

export default function Switch09() {
  const id = useId();
  return (
    <div className="inline-flex items-center gap-2">
      <Switch
        className="h-3 w-9 border-none outline-offset-[6px] [&_span]:border [&_span]:border-input"
        id={id}
      />
      <Label className="sr-only" htmlFor={id}>
        Slim track toggle
      </Label>
    </div>
  );
}
