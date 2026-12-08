import { useId } from "react";
import { Badge } from "@/blueprints/ui/badge";
import { Label } from "@/blueprints/ui/label";
import { RadioGroup, RadioGroupItem } from "@/blueprints/ui/radio-group";

export default function Radio18() {
  const id = useId();

  const items = [
    { label: "Free", price: "$7/mo", value: "1" },
    { label: "Solo", price: "$24/mo", value: "2" },
    { label: "Studio", price: "$42/mo", value: "3" },
    { label: "Business", price: "Quote", value: "4" },
  ];

  return (
    <fieldset className="space-y-4">
      <legend className="font-medium text-foreground text-sm leading-none">
        Select a tier
      </legend>
      <RadioGroup
        className="gap-0 -space-y-px rounded-md shadow-xs"
        defaultValue="2"
      >
        {items.map((item) => (
          <div
            className="relative flex flex-col gap-4 border border-input p-4 outline-none first:rounded-t-md last:rounded-b-md has-data-checked:z-10 has-data-checked:border-primary/50 has-data-checked:bg-accent"
            key={`${id}-${item.value}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <RadioGroupItem
                  aria-describedby={`${`${id}-${item.value}`}-price`}
                  className="after:absolute after:inset-0"
                  id={`${id}-${item.value}`}
                  value={item.value}
                />
                <Label
                  className="inline-flex items-start"
                  htmlFor={`${id}-${item.value}`}
                >
                  {item.label}
                  {item.value === "2" && (
                    <Badge className="ms-2 -mt-1">Favourite</Badge>
                  )}
                </Label>
              </div>
              <div
                className="text-muted-foreground text-xs leading-[inherit]"
                id={`${`${id}-${item.value}`}-price`}
              >
                {item.price}
              </div>
            </div>
          </div>
        ))}
      </RadioGroup>
    </fieldset>
  );
}
