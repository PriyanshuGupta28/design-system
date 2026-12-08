import { useId } from "react";
import { Button } from "@/blueprints/ui/button";
import { Label } from "@/blueprints/ui/label";
import { Textarea } from "@/blueprints/ui/textarea";

export default function Textarea15() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Text area with full-width action</Label>
      <Textarea id={id} placeholder="Share a quick thought" />
      <Button className="w-full" variant="outline">
        Post
      </Button>
    </div>
  );
}
