"use client";

import { useState } from "react";
import { Label } from "@/blueprints/ui/label";
import { Slider } from "@/blueprints/ui/slider";

export default function Slider20() {
  const [value, setValue] = useState([3]);

  const labels = ["Dreadful", "Weak", "Fine", "Great", "Superb"];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <Label className="leading-6">How did it go</Label>
        <span className="font-medium text-sm">{labels[value[0] - 1]}</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-2xl">😡</span>
        <Slider
          aria-label="How did it go"
          max={5}
          min={1}
          onValueChange={setValue}
          value={value}
        />
        <span className="text-2xl">😍</span>
      </div>
    </div>
  );
}
