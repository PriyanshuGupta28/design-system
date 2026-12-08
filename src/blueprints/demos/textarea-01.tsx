"use client";

import { useState } from "react";
import { Field, FieldDescription, FieldLabel, Textarea } from "@/components";

const LIMIT = 280;

export default function Textarea01() {
  const [text, setText] = useState("");
  const left = LIMIT - text.length;

  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Short bio</FieldLabel>
      <Textarea
        maxLength={LIMIT}
        onChange={(event) => setText(event.target.value)}
        placeholder="Tell readers a little about yourself"
        rows={4}
        value={text}
      />
      <div className="flex items-start justify-between gap-3">
        <FieldDescription>Shown beneath your posts.</FieldDescription>
        <span
          aria-live="polite"
          className={
            left < 20
              ? "text-danger text-sm tabular-nums"
              : "text-muted-foreground text-sm tabular-nums"
          }
        >
          {left} left
        </span>
      </div>
    </Field>
  );
}
