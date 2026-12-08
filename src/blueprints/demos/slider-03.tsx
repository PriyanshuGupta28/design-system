"use client";

import { useState } from "react";
import { Badge, Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Slider } from "@/components";

const DEFAULT: [number, number] = [300, 900];

export default function Slider03() {
  const [range, setRange] = useState<number[]>(DEFAULT);
  const fmt = (n: number) => `$${n.toLocaleString()}`;
  const changed = range[0] !== DEFAULT[0] || range[1] !== DEFAULT[1];

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Monthly budget</CardTitle>
        <CardDescription>Drag either handle to set a floor and a ceiling.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-2 text-sm tabular-nums">
          <Badge variant="outline">{fmt(range[0])}</Badge>
          <span className="text-muted-foreground">to</span>
          <Badge variant="outline">{fmt(range[1])}</Badge>
        </div>
        <Slider
          getAriaLabel={(i) => (i === 0 ? "Budget floor" : "Budget ceiling")}
          max={2000}
          min={0}
          minStepsBetweenValues={1}
          onValueChange={(v) => setRange([...(v as readonly number[])])}
          step={50}
          value={range}
        />
      </CardContent>
      <CardFooter className="justify-end">
        <Button disabled={!changed} onClick={() => setRange(DEFAULT)} size="sm" variant="ghost">
          Restore defaults
        </Button>
      </CardFooter>
    </Card>
  );
}
