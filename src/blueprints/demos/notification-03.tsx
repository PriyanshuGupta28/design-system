"use client";

import { useState } from "react";

import { Button, Checkbox, Switch } from "@/components";

const channels = ["Email digest", "Mobile push", "Desktop banner"];

export default function Notification03() {
  const [paused, setPaused] = useState(false);
  const [selected, setSelected] = useState<string[]>(["Email digest"]);

  const toggle = (name: string, on: boolean) =>
    setSelected((prev) => (on ? [...prev, name] : prev.filter((n) => n !== name)));

  return (
    <div className="w-full max-w-sm space-y-4 rounded-lg border border-border bg-surface p-4 shadow-well">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="font-medium text-sm" id="pause-label">
            Pause everything
          </p>
          <p className="text-muted-foreground text-xs">
            Silence all alerts until tomorrow morning.
          </p>
        </div>
        <Switch aria-labelledby="pause-label" checked={paused} onCheckedChange={setPaused} />
      </div>
      <fieldset
        className="space-y-2 border-border border-t pt-3 disabled:opacity-50"
        disabled={paused}
      >
        <legend className="sr-only">Delivery channels</legend>
        {channels.map((name) => (
          <label className="flex items-center gap-2 text-sm" key={name}>
            <Checkbox
              checked={selected.includes(name)}
              disabled={paused}
              onCheckedChange={(on) => toggle(name, on)}
            />
            {name}
          </label>
        ))}
      </fieldset>
      <Button size="sm" variant="secondary">
        Save preferences
      </Button>
    </div>
  );
}
