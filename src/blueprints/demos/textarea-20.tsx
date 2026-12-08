import { useId } from "react";
import { Label } from "@/blueprints/ui/label";
import { Textarea } from "@/blueprints/ui/textarea";

export default function Textarea20() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Text area with a fixed size</Label>
      <Textarea
        className="[resize:none]"
        id={id}
        placeholder="Share a quick thought"
      />
    </div>
  );
}
