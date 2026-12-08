"use client";

import { BellIcon, BellOffIcon, BellRingIcon } from "lucide-react";
import { useState } from "react";
import { Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Slider } from "@/components";

const levels = [
  { description: "Alerts stay silent until you open the app.", icon: BellOffIcon, name: "Quiet", value: 0 },
  { description: "Only direct mentions reach you.", icon: BellIcon, name: "Balanced", value: 50 },
  { description: "Every update pings your device.", icon: BellRingIcon, name: "Eager", value: 100 },
];

export default function Slider02() {
  const [value, setValue] = useState(50);
  const current = levels.find((l) => l.value === value) ?? levels[1];
  const Icon = current.icon;

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Icon aria-hidden="true" className="text-muted-foreground" size={18} />
          Alert intensity
          <Badge className="ms-auto" variant="secondary">{current.name}</Badge>
        </CardTitle>
        <CardDescription>{current.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Slider
          getAriaLabel={() => "Alert intensity"}
          onValueChange={(v) => setValue(v as number)}
          step={50}
          value={value}
        />
        <div className="flex gap-2">
          {levels.map((l) => (
            <Button
              aria-pressed={l.value === value}
              className="flex-1"
              key={l.name}
              onClick={() => setValue(l.value)}
              size="sm"
              variant={l.value === value ? "secondary" : "outline"}
            >
              {l.name}
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
