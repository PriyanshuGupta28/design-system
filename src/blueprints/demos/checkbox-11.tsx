import { useId } from "react";
import { Checkbox } from "@/blueprints/ui/checkbox";
import { Label } from "@/blueprints/ui/label";

export default function Checkbox11() {
  const id = useId();
  return (
    <div className="flex gap-6">
      <div className="flex items-center gap-2">
        <Checkbox id={`${id}-a`} />
        <Label htmlFor={`${id}-a`}>Svelte</Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id={`${id}-b`} />
        <Label htmlFor={`${id}-b`}>Remix</Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id={`${id}-c`} />
        <Label htmlFor={`${id}-c`}>Nuxt</Label>
      </div>
    </div>
  );
}
