import { useId } from "react";
import { Input } from "@/blueprints/ui/input";
import { Label } from "@/blueprints/ui/label";

export default function Input07() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <div className="flex items-center justify-between gap-2">
        <Label className="leading-6" htmlFor={id}>
          Field with a tag
        </Label>
        <span className="text-muted-foreground text-sm">Not required</span>
      </div>
      <Input id={id} placeholder="Your address" type="email" />
    </div>
  );
}
