"use client";

import { useState } from "react";
import { RadioGroup, RadioGroupItem } from "@/components";

const slots = [
  { disabled: false, id: "morning", label: "Morning, 8 to 11" },
  { disabled: false, id: "afternoon", label: "Afternoon, 12 to 4" },
  { disabled: true, id: "evening", label: "Evening, 5 to 8 (fully booked)" },
];

export default function Radio03() {
  const [slot, setSlot] = useState<string | null>(null);
  const missing = slot === null;

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <p className="text-sm font-medium" id="radio-03-label">
        Delivery window
      </p>
      <RadioGroup
        aria-describedby="radio-03-help"
        aria-labelledby="radio-03-label"
        onValueChange={(value) => setSlot(value as string)}
        value={slot}
      >
        {slots.map((item) => (
          <label
            className={`flex items-center gap-2 text-sm ${item.disabled ? "cursor-not-allowed text-muted-foreground" : "cursor-pointer"}`}
            key={item.id}
          >
            <RadioGroupItem disabled={item.disabled} value={item.id} />
            {item.label}
          </label>
        ))}
      </RadioGroup>
      <p
        className={`text-sm ${missing ? "text-danger" : "text-muted-foreground"}`}
        id="radio-03-help"
      >
        {missing ? "Select a window to continue." : "We will text you on the day."}
      </p>
    </div>
  );
}
