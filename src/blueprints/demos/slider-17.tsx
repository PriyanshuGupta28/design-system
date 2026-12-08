"use client";

import { Label } from "@/blueprints/ui/label";
import { Slider } from "@/blueprints/ui/slider";

export default function Slider17() {
  return (
    <div className="*:not-first:mt-4">
      <Label>Slider with several handles</Label>
      <Slider
        aria-label="Slider with several handles"
        defaultValue={[25, 50, 100]}
        showTooltip
        tooltipContent={(value) => `${value}%`}
      />
    </div>
  );
}
