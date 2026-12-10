import { RadioGroup, RadioGroupItem } from "@/blueprints/ui/radio-group";

export default function Radio10() {
  return (
    <fieldset className="space-y-4">
      <legend className="font-medium text-foreground text-sm leading-none">
        Pick a shade
      </legend>
      <RadioGroup className="flex flex-row gap-1.5" defaultValue="blue">
        <RadioGroupItem
          aria-label="Ocean"
          className="size-6 border-blue-500 bg-blue-500 shadow-none data-checked:border-blue-500 data-checked:bg-blue-500"
          value="blue"
        />
        <RadioGroupItem
          aria-label="Dusk"
          className="size-6 border-indigo-500 bg-indigo-500 shadow-none data-checked:border-indigo-500 data-checked:bg-indigo-500"
          value="indigo"
        />
        <RadioGroupItem
          aria-label="Blossom"
          className="size-6 border-pink-500 bg-pink-500 shadow-none data-checked:border-pink-500 data-checked:bg-pink-500"
          value="pink"
        />
        <RadioGroupItem
          aria-label="Ember"
          className="size-6 border-red-500 bg-red-500 shadow-none data-checked:border-red-500 data-checked:bg-red-500"
          value="Ember"
        />
        <RadioGroupItem
          aria-label="Tangerine"
          className="size-6 border-orange-500 bg-orange-500 shadow-none data-checked:border-orange-500 data-checked:bg-orange-500"
          value="Tangerine"
        />
        <RadioGroupItem
          aria-label="Honey"
          className="size-6 border-amber-500 bg-amber-500 shadow-none data-checked:border-amber-500 data-checked:bg-amber-500"
          value="Honey"
        />
        <RadioGroupItem
          aria-label="Fern"
          className="size-6 border-emerald-500 bg-emerald-500 shadow-none data-checked:border-emerald-500 data-checked:bg-emerald-500"
          value="Fern"
        />
      </RadioGroup>
    </fieldset>
  );
}
