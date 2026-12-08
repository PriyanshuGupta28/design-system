import { useId } from "react";
import { Input } from "@/blueprints/ui/input";
import { Label } from "@/blueprints/ui/label";

export default function Input05() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>
        Mandatory field <span className="text-destructive">*</span>
      </Label>
      <Input id={id} placeholder="Your address" required type="email" />
    </div>
  );
}
