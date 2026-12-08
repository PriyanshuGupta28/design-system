import { useId } from "react";
import { Input } from "@/blueprints/ui/input";
import { Label } from "@/blueprints/ui/label";

export default function Input10() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Field with soft fill</Label>
      <Input
        className="border-transparent bg-muted shadow-none"
        id={id}
        placeholder="Your address"
        type="email"
      />
    </div>
  );
}
