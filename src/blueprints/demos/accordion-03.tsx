"use client";

import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Button,
} from "@/components";

const notes = [
  {
    body: "Version 2.4 adds keyboard shortcuts to every list and fixes a flicker when switching tabs.",
    id: "v24",
    title: "Version 2.4",
  },
  {
    body: "Version 2.3 introduces saved views and a calmer empty state for new projects.",
    id: "v23",
    title: "Version 2.3",
  },
  {
    body: "Version 2.2 speeds up large imports and improves error messages for malformed files.",
    id: "v22",
    title: "Version 2.2",
  },
  {
    body: "Version 2.1 brings the first dark theme and a refreshed settings page.",
    id: "v21",
    title: "Version 2.1",
  },
];

export default function Accordion03() {
  const [open, setOpen] = useState<string[]>([]);
  const allOpen = open.length === notes.length;

  return (
    <div className="w-full max-w-lg">
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-sm font-medium">Release notes</h2>
        <Button
          onClick={() => setOpen(allOpen ? [] : notes.map((note) => note.id))}
          size="sm"
          variant="outline"
        >
          {allOpen ? "Collapse all" : "Expand all"}
        </Button>
      </div>
      <Accordion
        multiple
        onValueChange={(value) => setOpen(value as string[])}
        value={open}
      >
        {notes.map((note) => (
          <AccordionItem key={note.id} value={note.id}>
            <AccordionTrigger>{note.title}</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              {note.body}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
