"use client";

import { useId } from "react";
import { Label } from "@/blueprints/ui/label";
import { Textarea } from "@/blueprints/ui/textarea";

export default function Textarea22() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Text area that expands as you type</Label>
      <Textarea
        className="field-sizing-content max-h-29.5 min-h-0 resize-none py-1.75"
        id={id}
        placeholder="Share a quick thought"
      />
    </div>
  );
}
