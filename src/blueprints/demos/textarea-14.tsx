import { useId } from "react";
import { Button } from "@/blueprints/ui/button";
import { Label } from "@/blueprints/ui/label";
import { Textarea } from "@/blueprints/ui/textarea";

export default function Textarea14() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Text area with action below, right</Label>
      <Textarea id={id} placeholder="Share a quick thought" />
      <div className="flex justify-end">
        <Button variant="outline">Post</Button>
      </div>
    </div>
  );
}
