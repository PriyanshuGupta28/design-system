import { useId } from "react";
import { Label } from "@/blueprints/ui/label";
import { Textarea } from "@/blueprints/ui/textarea";

export default function Textarea12() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Locked text area</Label>
      <Textarea disabled id={id} placeholder="Share a quick thought" />
    </div>
  );
}
