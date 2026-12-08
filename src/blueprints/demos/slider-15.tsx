"use client";

import { useState } from "react";
import { Label } from "@/blueprints/ui/label";
import { Slider } from "@/blueprints/ui/slider";

export default function Slider15() {
  const [value, setValue] = useState([25, 75]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <Label className="leading-6">Two-handle slider with readout</Label>
        <output className="font-medium text-sm tabular-nums">
          {value[0]} - {value[1]}
        </output>
      </div>
      <Slider
        aria-label="Two-handle slider with readout"
        onValueChange={setValue}
        value={value}
      />
    </div>
  );
}
