import { CheckIcon, MinusIcon } from "lucide-react";
import { useId } from "react";
import { RadioGroup, RadioGroupItem } from "@/blueprints/ui/radio-group";

const items = [
  { image: "/media/ui-light.svg", label: "Bright", value: "1" },
  { image: "/media/ui-dark.svg", label: "Night", value: "2" },
  { image: "/media/ui-system.svg", label: "Auto", value: "3" },
];

export default function Radio21() {
  const id = useId();
  return (
    <fieldset className="space-y-4">
      <legend className="font-medium text-foreground text-sm leading-none">
        Select an appearance
      </legend>
      <RadioGroup className="flex flex-row gap-3" defaultValue="1">
        {items.map((item) => (
          <label key={`${id}-${item.value}`}>
            <RadioGroupItem
              className="peer sr-only after:absolute after:inset-0"
              id={`${id}-${item.value}`}
              value={item.value}
            />
            <img
              alt={item.label}
              className="relative cursor-pointer overflow-hidden rounded-md border border-input shadow-xs outline-none transition-[color,box-shadow] peer-focus-visible:ring-[3px] peer-focus-visible:ring-ring/50 peer-data-disabled:cursor-not-allowed peer-data-checked:border-ring peer-data-checked:bg-accent peer-data-disabled:opacity-50"
              height={70}
              src={item.image}
              width={88}
            />
            <span className="group mt-2 flex items-center gap-1 peer-data-unchecked:text-muted-foreground/70">
              <CheckIcon
                aria-hidden="true"
                className="group-peer-data-unchecked:hidden"
                size={16}
              />
              <MinusIcon
                aria-hidden="true"
                className="group-peer-data-checked:hidden"
                size={16}
              />
              <span className="font-medium text-xs">{item.label}</span>
            </span>
          </label>
        ))}
      </RadioGroup>
    </fieldset>
  );
}
