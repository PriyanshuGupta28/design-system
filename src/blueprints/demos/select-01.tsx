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

const sortOptions = [
  { label: "Newest first", value: "newest" },
  { label: "Oldest first", value: "oldest" },
  { label: "Most replies", value: "replies" },
  { label: "Alphabetical", value: "alpha" },
];

const rangeOptions = [
  { label: "Past week", value: "week" },
  { label: "Past month", value: "month" },
  { label: "Past year", value: "year" },
];

export default function Select01() {
  return (
    <div className="flex flex-wrap items-end justify-center gap-3">
      <Field name="sort" className="w-40">
        <FieldLabel className="text-xs text-muted-foreground">Order</FieldLabel>
        <Select items={sortOptions} defaultValue="newest">
          <SelectTrigger size="sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {sortOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <Field name="range" className="w-36">
        <FieldLabel className="text-xs text-muted-foreground">Window</FieldLabel>
        <Select items={rangeOptions} defaultValue="month">
          <SelectTrigger size="sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {rangeOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
    </div>
  );
}
