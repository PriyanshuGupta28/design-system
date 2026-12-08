"use client";

import { useState } from "react";

import { Badge, Switch } from "@/components";

const rows = [
  { beta: false, description: "Keep the sidebar open on large screens.", id: "pin", label: "Pin sidebar" },
  { beta: true, description: "Suggest titles while you type a draft.", id: "suggest", label: "Smart titles" },
  { beta: false, description: "Send a short recap every Friday.", id: "recap", label: "Weekly recap" },
];

export default function Other03() {
  const [on, setOn] = useState<Record<string, boolean>>({ pin: true });

  return (
    <div className="w-full max-w-md divide-y divide-border rounded-lg border border-border bg-surface shadow-well">
      {rows.map((row) => (
        <div className="flex items-center gap-4 px-4 py-3" key={row.id}>
          <div className="grow">
            <p className="flex items-center gap-2 font-medium text-sm" id={`${row.id}-label`}>
              {row.label}
              {row.beta && <Badge variant="outline">Beta</Badge>}
            </p>
            <p className="text-muted-foreground text-xs">{row.description}</p>
          </div>
          <Switch
            aria-labelledby={`${row.id}-label`}
            checked={!!on[row.id]}
            onCheckedChange={(next) => setOn((prev) => ({ ...prev, [row.id]: next }))}
          />
        </div>
      ))}
    </div>
  );
}
