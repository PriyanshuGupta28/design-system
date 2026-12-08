"use client";

import { useState } from "react";
import { Button, Card, CardFooter, Textarea } from "@/components";

export default function Textarea03() {
  const [text, setText] = useState("");
  const [posted, setPosted] = useState<string[]>([]);

  return (
    <Card className="w-full max-w-md" size="sm">
      <label className="sr-only" htmlFor="textarea-03-note">
        Add a note to this thread
      </label>
      <Textarea
        className="min-h-0 resize-none border-transparent bg-muted shadow-none"
        id="textarea-03-note"
        onChange={(event) => setText(event.target.value)}
        placeholder="Add a note to this thread"
        rows={3}
        value={text}
      />
      {posted.length > 0 ? (
        <ul aria-label="Posted notes" className="mt-3 grid gap-1.5 text-sm">
          {posted.map((note, index) => (
            <li className="rounded-md bg-muted px-3 py-2" key={`${index}-${note}`}>
              {note}
            </li>
          ))}
        </ul>
      ) : null}
      <CardFooter className="justify-between">
        <span className="text-muted-foreground text-xs">
          {text.trim().length === 0 ? "Nothing written yet" : `${text.trim().length} characters`}
        </span>
        <Button
          disabled={text.trim().length === 0}
          onClick={() => {
            setPosted((prev) => [...prev, text.trim()]);
            setText("");
          }}
          size="sm"
        >
          Add note
        </Button>
      </CardFooter>
    </Card>
  );
}
