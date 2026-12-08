"use client";

import { useState } from "react";
import { Switch } from "@/components";

const SCOPES = ["Read notes", "Edit notes", "Share links", "Manage billing"];

export default function Switch03() {
  const [granted, setGranted] = useState<string[]>(["Read notes"]);
  const allOn = granted.length === SCOPES.length;

  const toggleScope = (scope: string, next: boolean) =>
    setGranted((prev) =>
      next ? [...prev, scope] : prev.filter((item) => item !== scope),
    );

  return (
    <fieldset className="w-full max-w-xs rounded-lg border border-border p-4">
      <legend className="px-1 font-medium text-sm">Access for this key</legend>
      <div className="flex items-center justify-between gap-3 border-b border-border pb-3">
        <label className="font-medium text-sm" htmlFor="switch-03-all">
          Allow everything
        </label>
        <Switch
          checked={allOn}
          id="switch-03-all"
          onCheckedChange={(next) => setGranted(next ? [...SCOPES] : [])}
        />
      </div>
      <div className="mt-3 grid gap-2.5">
        {SCOPES.map((scope) => (
          <div className="flex items-center justify-between gap-3" key={scope}>
            <label
              className="text-muted-foreground text-sm"
              htmlFor={`switch-03-${scope}`}
            >
              {scope}
            </label>
            <Switch
              checked={granted.includes(scope)}
              id={`switch-03-${scope}`}
              onCheckedChange={(next) => toggleScope(scope, next)}
            />
          </div>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 text-muted-foreground text-xs">
        {granted.length} of {SCOPES.length} permissions granted
      </p>
    </fieldset>
  );
}
