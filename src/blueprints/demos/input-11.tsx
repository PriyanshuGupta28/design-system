import { useId } from "react";
import { Input } from "@/blueprints/ui/input";
import { Label } from "@/blueprints/ui/label";

export default function Input11() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Locked field</Label>
      <Input disabled id={id} placeholder="Your address" type="email" />
    </div>
  );
}
