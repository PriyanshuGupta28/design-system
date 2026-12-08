"use client";

import { useState } from "react";
import { Badge, Switch } from "@/components";

export default function Switch02() {
  const [online, setOnline] = useState(false);

  return (
    <div className="flex w-full max-w-xs items-center justify-between gap-3 rounded-lg border border-border bg-surface px-3 py-2.5 shadow-well">
      <div className="flex items-center gap-2">
        <label className="font-medium text-sm" htmlFor="switch-02-status">
          Studio status
        </label>
        <Badge variant={online ? "success" : "secondary"}>
          {online ? "Open" : "Closed"}
        </Badge>
      </div>
      <Switch
        checked={online}
        id="switch-02-status"
        onCheckedChange={setOnline}
      />
    </div>
  );
}
