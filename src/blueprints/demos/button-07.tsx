import { useId } from "react";
import { Button } from "@/blueprints/ui/button";
import { Input } from "@/blueprints/ui/input";
import { Label } from "@/blueprints/ui/label";

export default function Button07() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Field beside an action</Label>
      <div className="flex gap-2">
        <Input className="flex-1" id={id} placeholder="Email" type="email" />
        <Button variant="outline">Submit</Button>
      </div>
    </div>
  );
}
