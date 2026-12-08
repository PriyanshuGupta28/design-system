"use client";

import { useState } from "react";
import {
  Badge,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  CheckboxGroup,
} from "@/components";

const options = [
  { description: "A short note when someone replies.", label: "Replies", value: "replies" },
  { description: "One tidy email every Monday.", label: "Weekly recap", value: "recap" },
  { description: "Heads-up before a plan renews.", label: "Billing", value: "billing" },
];

export default function Checkbox01() {
  const [value, setValue] = useState<string[]>(["replies"]);

  return (
    <Card as="section" aria-labelledby="notify-title" className="w-full max-w-sm" size="sm">
      <CardHeader>
        <CardTitle id="notify-title">Email me about</CardTitle>
        <CardDescription>Pick what lands in your inbox.</CardDescription>
      </CardHeader>
      <CheckboxGroup
        aria-labelledby="notify-title"
        className="mt-3 gap-3"
        onValueChange={setValue}
        value={value}
      >
        {options.map((option) => (
          <label className="flex items-start gap-2.5" key={option.value}>
            <Checkbox className="mt-0.5" value={option.value} />
            <span className="grid gap-0.5">
              <span className="font-medium text-foreground text-sm">
                {option.label}
              </span>
              <span className="text-muted-foreground text-xs">
                {option.description}
              </span>
            </span>
          </label>
        ))}
      </CheckboxGroup>
      <div className="mt-4">
        <Badge variant="secondary">{value.length} of {options.length} on</Badge>
      </div>
    </Card>
  );
}
