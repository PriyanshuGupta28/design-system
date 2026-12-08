import { useId } from "react";
import { Label } from "@/blueprints/ui/label";
import { Switch } from "@/blueprints/ui/switch";

export default function Switch08() {
  const id = useId();
  return (
    <div className="inline-flex items-center gap-2">
      <Switch className="rounded-sm [&_span]:rounded" id={id} />
      <Label className="sr-only" htmlFor={id}>
        Squared toggle
      </Label>
    </div>
  );
}
