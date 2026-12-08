import { useId } from "react";
import { Label } from "@/blueprints/ui/label";
import { Textarea } from "@/blueprints/ui/textarea";

export default function Textarea11() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Low-profile text area</Label>
      <Textarea
        className="min-h-0"
        id={id}
        placeholder="Share a quick thought"
        rows={2}
      />
    </div>
  );
}
