import { CheckIcon } from "lucide-react";
import { useId } from "react";
import { Badge } from "@/blueprints/ui/badge";
import { Checkbox } from "@/blueprints/ui/checkbox";

export default function Badge14() {
  const id = useId();
  return (
    <Badge className="relative outline-none has-focus-visible:border-ring has-data-unchecked:bg-muted has-data-unchecked:text-muted-foreground has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50">
      <Checkbox
        className="peer sr-only after:absolute after:inset-0"
        defaultChecked
        id={id}
      />
      <CheckIcon
        aria-hidden="true"
        className="hidden peer-data-checked:block"
        size={12}
      />
      <label
        className="cursor-pointer select-none after:absolute after:inset-0"
        htmlFor={id}
      >
        Pinnable
      </label>
    </Badge>
  );
}
