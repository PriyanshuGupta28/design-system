"use client";

import { useState } from "react";
import { Badge } from "@/components";
import { CheckIcon } from "@/icons";

const topics = ["Billing", "Security", "Product news", "Team updates", "Events"];

export default function Badge03() {
  const [selected, setSelected] = useState<string[]>(["Security", "Product news"]);

  const toggle = (topic: string) =>
    setSelected((current) =>
      current.includes(topic) ? current.filter((t) => t !== topic) : [...current, topic],
    );

  return (
    <div className="space-y-2">
      <p className="font-medium text-foreground text-sm" id="topics-label">
        Email topics
      </p>
      <div aria-labelledby="topics-label" className="flex flex-wrap gap-2" role="group">
        {topics.map((topic) => {
          const on = selected.includes(topic);
          return (
            <button
              aria-pressed={on}
              className="rounded-full outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
              key={topic}
              onClick={() => toggle(topic)}
              type="button"
            >
              <Badge className="cursor-pointer gap-1 py-1" variant={on ? "default" : "outline"}>
                {on ? <CheckIcon aria-hidden="true" /> : null}
                {topic}
              </Badge>
            </button>
          );
        })}
      </div>
      <p className="text-muted-foreground text-xs">{selected.length} of {topics.length} selected</p>
    </div>
  );
}
