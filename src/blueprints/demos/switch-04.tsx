import { useId } from "react";
import { Label } from "@/blueprints/ui/label";
import { Switch } from "@/blueprints/ui/switch";

export default function Switch04() {
  const id = useId();
  return (
    <div className="inline-flex items-center gap-2">
      <Switch id={id} />
      <Label className="sr-only" htmlFor={id}>
        Plain toggle
      </Label>
    </div>
  );
}
