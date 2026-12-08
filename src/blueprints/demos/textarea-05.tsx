import { useId } from "react";
import { Label } from "@/blueprints/ui/label";
import { Textarea } from "@/blueprints/ui/textarea";

export default function Textarea05() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>
        Mandatory text area <span className="text-destructive">*</span>
      </Label>
      <Textarea id={id} placeholder="Write your note here" required />
    </div>
  );
}
