import { useId } from "react";
import { Input } from "@/blueprints/ui/input";
import { Label } from "@/blueprints/ui/label";

export default function Input38() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>View-only field</Label>
      <Input
        className="read-only:bg-muted"
        defaultValue="Shown for reference only"
        id={id}
        placeholder="Your address"
        readOnly
        type="email"
      />
    </div>
  );
}
