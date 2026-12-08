"use client";

import { useId } from "react";
import { useCharacterLimit } from "@/blueprints/hooks/use-character-limit";
import { Input } from "@/blueprints/ui/input";
import { Label } from "@/blueprints/ui/label";

export default function Input26() {
  const id = useId();
  const maxLength = 8;
  const {
    value,
    characterCount,
    handleChange,
    maxLength: limit,
  } = useCharacterLimit({ maxLength });

  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Field with remaining count</Label>
      <Input
        aria-describedby={`${id}-description`}
        id={id}
        maxLength={maxLength}
        onChange={handleChange}
        type="text"
        value={value}
      />
      <p
        aria-live="polite"
        className="mt-2 text-muted-foreground text-xs"
        id={`${id}-description`}
        role="status"
      >
        <span className="tabular-nums">{limit - characterCount}</span>{" "}
        characters remaining
      </p>
    </div>
  );
}
