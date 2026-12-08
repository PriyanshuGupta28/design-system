"use client";

import {
  Field,
  FieldLabel,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components";

const toppings = [
  { label: "Cheese", value: "cheese" },
  { label: "Mushrooms", value: "mushrooms" },
  { label: "Olives", value: "olives" },
  { label: "Peppers", value: "peppers" },
];

function formatToppings(values: string[]) {
  if (values.length === 0) return "No toppings";
  if (values.length === 1) {
    return toppings.find((topping) => topping.value === values[0])?.label;
  }
  return `${values.length} toppings`;
}

export function SelectMultipleExample() {
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel nativeLabel={false} render={<div />}>
        Toppings
      </FieldLabel>
      <Select items={toppings} multiple defaultValue={["cheese", "olives"]}>
        <SelectTrigger>
          <SelectValue>{formatToppings}</SelectValue>
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={false}>
          {toppings.map((topping) => (
            <SelectItem key={topping.value} value={topping.value}>
              {topping.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  );
}
