"use client";

import { useState } from "react";
import { Label } from "@/blueprints/ui/label";
import { Slider } from "@/blueprints/ui/slider";

export default function Slider21() {
  const [value, setValue] = useState([3]);

  const emojis = ["😡", "🙁", "😐", "🙂", "😍"];
  const labels = ["Dreadful", "Weak", "Fine", "Great", "Superb"];

  return (
    <div className="*:not-first:mt-3">
      <Label>How did it go</Label>
      <div className="flex items-center gap-2">
        <Slider
          aria-label="How did it go"
          max={5}
          min={1}
          onValueChange={setValue}
          showTooltip
          tooltipContent={(value) => labels[value - 1]}
          value={value}
        />
        <span className="text-2xl">{emojis[value[0] - 1]}</span>
      </div>
    </div>
  );
}
