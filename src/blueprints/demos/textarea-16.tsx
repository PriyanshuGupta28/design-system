import { useId } from "react";
import { Label } from "@/blueprints/ui/label";
import { Textarea } from "@/blueprints/ui/textarea";

export default function Textarea16() {
  const id = useId();
  return (
    <div className="group relative">
      <Label
        className="absolute start-1 top-0 z-10 block -translate-y-1/2 bg-background px-2 font-medium text-foreground text-xs group-has-disabled:opacity-50"
        htmlFor={id}
      >
        Text area with a label on the border
      </Label>
      <Textarea id={id} />
    </div>
  );
}
