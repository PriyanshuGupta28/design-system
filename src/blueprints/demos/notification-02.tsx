"use client";

import { useState } from "react";

import { Badge, Button } from "@/components";

const initial = [
  { id: "a", name: "Maren Holt", text: "left a comment on Q3 roadmap", time: "4 min" },
  { id: "b", name: "Tobias Wren", text: "shared Fieldnote handoff with you", time: "1 h" },
  { id: "c", name: "Ines Calder", text: "approved your pricing draft", time: "3 h" },
];

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("");
}

export default function Notification02() {
  const [unread, setUnread] = useState<string[]>(["a", "b"]);

  return (
    <section
      aria-label="Recent activity"
      className="w-full max-w-sm overflow-hidden rounded-lg border border-border bg-surface shadow-well"
    >
      <header className="flex items-center justify-between border-border border-b px-4 py-3">
        <h3 className="flex items-center gap-2 font-medium text-sm">
          Activity
          {unread.length > 0 && <Badge variant="secondary">{unread.length} new</Badge>}
        </h3>
        <Button onClick={() => setUnread([])} size="sm" variant="ghost">
          Mark all read
        </Button>
      </header>
      <ul className="divide-y divide-border">
        {initial.map((item) => (
          <li className="flex items-start gap-3 px-4 py-3" key={item.id}>
            <span
              aria-hidden="true"
              className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted font-medium text-xs"
            >
              {initials(item.name)}
            </span>
            <p className="grow text-muted-foreground text-sm">
              <span className="font-medium text-foreground">{item.name}</span>{" "}
              {item.text}
              <span className="block text-xs">{item.time} ago</span>
            </p>
            {unread.includes(item.id) && (
              <span className="mt-1.5 size-2 shrink-0 rounded-full bg-ink">
                <span className="sr-only">Unread</span>
              </span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
