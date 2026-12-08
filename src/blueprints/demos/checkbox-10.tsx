import { useId } from "react";
import { Checkbox } from "@/blueprints/ui/checkbox";
import { Label } from "@/blueprints/ui/label";

export default function Checkbox10() {
  const id = useId();
  return (
    <div className="flex items-center gap-2">
      <Checkbox id={id} />
      <Label htmlFor={id}>
        I accept the{" "}
        <a
          className="underline"
          href="/blueprints"
          rel="noreferrer"
          target="_blank"
        >
          usage policy
        </a>
      </Label>
    </div>
  );
}
