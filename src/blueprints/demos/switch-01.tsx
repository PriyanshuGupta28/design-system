"use client";

import { useState } from "react";
import { Card, CardDescription, CardHeader, CardTitle, Switch } from "@/components";

const PREFERENCES = [
  {
    id: "digest",
    title: "Weekly digest",
    detail: "A Monday summary of what moved in your workspace.",
    initial: true,
  },
  {
    id: "mentions",
    title: "Mentions",
    detail: "Tell me right away when a teammate tags me.",
    initial: true,
  },
  {
    id: "releases",
    title: "Release notes",
    detail: "Occasional news about new features.",
    initial: false,
  },
];

export default function Switch01() {
  const [values, setValues] = useState<Record<string, boolean>>(
    Object.fromEntries(PREFERENCES.map((p) => [p.id, p.initial])),
  );

  return (
    <Card className="w-full max-w-sm" size="sm">
      <CardHeader>
        <CardTitle>Email preferences</CardTitle>
        <CardDescription>Pick what lands in your inbox.</CardDescription>
      </CardHeader>
      <ul className="mt-4 divide-y divide-border">
        {PREFERENCES.map((pref) => (
          <li className="flex items-start justify-between gap-4 py-3" key={pref.id}>
            <div className="grid gap-0.5">
              <label className="font-medium text-sm" htmlFor={`pref-${pref.id}`}>
                {pref.title}
              </label>
              <p
                className="text-muted-foreground text-xs"
                id={`pref-${pref.id}-hint`}
              >
                {pref.detail}
              </p>
            </div>
            <Switch
              aria-describedby={`pref-${pref.id}-hint`}
              checked={values[pref.id]}
              id={`pref-${pref.id}`}
              onCheckedChange={(next) =>
                setValues((prev) => ({ ...prev, [pref.id]: next }))
              }
            />
          </li>
        ))}
      </ul>
    </Card>
  );
}
