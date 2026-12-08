"use client";

import { useState } from "react";
import { Label } from "@/blueprints/ui/label";
import { Slider } from "@/blueprints/ui/slider";

export default function Slider11() {
  const [value, setValue] = useState([25]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <Label className="leading-6">Slider with readout</Label>
        <output className="font-medium text-sm tabular-nums">{value[0]}</output>
      </div>
      <Slider
        aria-label="Slider with readout"
        onValueChange={setValue}
        value={value}
      />
    </div>
  );
}
