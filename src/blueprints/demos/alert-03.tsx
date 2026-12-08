"use client";

import { useId, useState } from "react";

import { Card, CardContent, CardHeader, CardTitle, Input } from "@/components";
import { CheckIcon, CircleIcon } from "@/icons";

const rules = [
  { label: "Eight or more characters", test: (v: string) => v.length >= 8 },
  { label: "One number", test: (v: string) => /\d/.test(v) },
  { label: "One capital letter", test: (v: string) => /[A-Z]/.test(v) },
];

export default function Alert03() {
  const id = useId();
  const [value, setValue] = useState("");
  const missing = rules.filter((rule) => !rule.test(value)).length;

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>New password</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <Input
          aria-describedby={`${id}-rules`}
          aria-label="New password"
          onChange={(event) => setValue(event.target.value)}
          placeholder="Type a password"
          type="password"
          value={value}
        />
        <div
          aria-live="polite"
          className="rounded-lg bg-muted p-3 text-sm"
          id={`${id}-rules`}
        >
          <p className="mb-2 font-medium">
            {missing === 0
              ? "Looks strong."
              : `${missing} ${missing === 1 ? "rule" : "rules"} still open`}
          </p>
          <ul className="space-y-1 text-muted-foreground">
            {rules.map((rule) => {
              const ok = rule.test(value);
              return (
                <li
                  className={`flex items-center gap-2 ${ok ? "text-success" : ""}`}
                  key={rule.label}
                >
                  {ok ? (
                    <CheckIcon aria-hidden="true" className="size-3.5" />
                  ) : (
                    <CircleIcon aria-hidden="true" className="size-3.5" />
                  )}
                  {rule.label}
                </li>
              );
            })}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
