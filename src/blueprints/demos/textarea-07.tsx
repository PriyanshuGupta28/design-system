import { useId } from "react";
import { Label } from "@/blueprints/ui/label";
import { Textarea } from "@/blueprints/ui/textarea";

export default function Textarea07() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <div className="flex items-center justify-between gap-2">
        <Label className="leading-6" htmlFor={id}>
          Text area with side note
        </Label>
        <span className="text-muted-foreground text-sm">Skippable</span>
      </div>
      <Textarea id={id} placeholder="Share a quick thought" />
    </div>
  );
}
