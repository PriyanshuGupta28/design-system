import { useId } from "react";
import { Checkbox } from "@/blueprints/ui/checkbox";
import { Label } from "@/blueprints/ui/label";

export default function Checkbox23() {
  const id = useId();
  return (
    <div className="grid gap-3">
      <div className="flex items-center gap-2">
        <Checkbox id={`${id}-1`} />
        <Label htmlFor={`${id}-1`}>Svelte</Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id={`${id}-2`} />
        <Label htmlFor={`${id}-2`}>Remix</Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id={`${id}-3`} />
        <Label htmlFor={`${id}-3`}>Nuxt</Label>
      </div>
    </div>
  );
}
