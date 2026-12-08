"use client";

import { useId } from "react";
import { useCharacterLimit } from "@/blueprints/hooks/use-character-limit";
import { Input } from "@/blueprints/ui/input";
import { Label } from "@/blueprints/ui/label";

export default function Input25() {
  const id = useId();
  const maxLength = 50;
  const {
    value,
    characterCount,
    handleChange,
    maxLength: limit,
  } = useCharacterLimit({ maxLength });

  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Field with length counter</Label>
      <div className="relative">
        <Input
          aria-describedby={`${id}-description`}
          className="peer pe-14"
          id={id}
          maxLength={maxLength}
          onChange={handleChange}
          type="text"
          value={value}
        />
        <div
          aria-live="polite"
          className="pointer-events-none absolute inset-y-0 end-0 flex items-center justify-center pe-3 text-muted-foreground text-xs tabular-nums peer-disabled:opacity-50"
          id={`${id}-description`}
          role="status"
        >
          {characterCount}/{limit}
        </div>
      </div>
    </div>
  );
}
