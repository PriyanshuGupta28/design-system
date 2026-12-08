import { useId } from "react";
import { Label } from "@/blueprints/ui/label";
import { Switch } from "@/blueprints/ui/switch";

export default function Switch07() {
  const id = useId();
  return (
    <div className="inline-flex items-center gap-2">
      <Switch disabled id={id} />
      <Label className="sr-only" htmlFor={id}>
        Unavailable toggle
      </Label>
    </div>
  );
}
