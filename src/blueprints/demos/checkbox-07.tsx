import { useId } from "react";
import { Checkbox } from "@/blueprints/ui/checkbox";
import { Label } from "@/blueprints/ui/label";

export default function Checkbox07() {
  const id = useId();
  return (
    <div className="flex items-center gap-2">
      <Checkbox disabled id={id} />
      <Label htmlFor={id}>Locked option</Label>
    </div>
  );
}
