import { useId } from "react";
import { Label } from "@/blueprints/ui/label";
import { Textarea } from "@/blueprints/ui/textarea";

export default function Textarea10() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Text area on a soft fill</Label>
      <Textarea
        className="border-transparent bg-muted shadow-none"
        id={id}
        placeholder="Share a quick thought"
      />
    </div>
  );
}
