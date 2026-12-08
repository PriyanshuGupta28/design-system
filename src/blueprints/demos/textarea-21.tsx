import { useId } from "react";
import { Label } from "@/blueprints/ui/label";
import { Textarea } from "@/blueprints/ui/textarea";

export default function Textarea21() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>View-only text area</Label>
      <Textarea
        className="read-only:bg-muted"
        defaultValue="This text can be read but not edited"
        id={id}
        placeholder="Share a quick thought"
        readOnly
      />
    </div>
  );
}
