import { useId } from "react";
import { Label } from "@/blueprints/ui/label";
import { RadioGroup, RadioGroupItem } from "@/blueprints/ui/radio-group";

export default function Radio07() {
  const id = useId();
  return (
    <RadioGroup className="gap-6" defaultValue="1">
      <div className="flex items-start gap-2">
        <RadioGroupItem
          aria-describedby={`${id}-1-description`}
          id={`${id}-1`}
          value="1"
        />
        <div className="grid grow gap-2">
          <Label htmlFor={`${id}-1`}>
            Compact{" "}
            <span className="font-normal text-muted-foreground text-xs leading-[inherit]">
              (Note)
            </span>
          </Label>
          <p
            className="text-muted-foreground text-xs"
            id={`${id}-1-description`}
          >
            Pair this card with a title and a short note.
          </p>
        </div>
      </div>
      <div className="flex items-start gap-2">
        <RadioGroupItem
          aria-describedby={`${id}-2-description`}
          id={`${id}-2`}
          value="2"
        />
        <div className="grid grow gap-2">
          <Label htmlFor={`${id}-2`}>
            Spacious{" "}
            <span className="font-normal text-muted-foreground text-xs leading-[inherit]">
              (Note)
            </span>
          </Label>
          <p
            className="text-muted-foreground text-xs"
            id={`${id}-2-description`}
          >
            Pair this card with a title and a short note.
          </p>
        </div>
      </div>
    </RadioGroup>
  );
}
