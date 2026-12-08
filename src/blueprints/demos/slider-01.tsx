"use client";

import { Card, CardContent, Slider, SliderLabel, SliderValue } from "@/components";

const rows = [
  { defaultValue: 60, label: "Brightness" },
  { defaultValue: 35, label: "Contrast" },
  { defaultValue: 50, label: "Warmth" },
];

export default function Slider01() {
  return (
    <Card className="w-full max-w-xs">
      <CardContent className="space-y-4">
        {rows.map((row) => (
          <Slider defaultValue={row.defaultValue} key={row.label}>
            <div className="mb-2 flex items-center justify-between">
              <SliderLabel>{row.label}</SliderLabel>
              <SliderValue className="text-muted-foreground text-xs tabular-nums" />
            </div>
          </Slider>
        ))}
      </CardContent>
    </Card>
  );
}
