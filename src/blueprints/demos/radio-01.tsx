"use client";

import { useState } from "react";
import { Badge, Card, CardContent, RadioGroup, RadioGroupItem } from "@/components";

const plans = [
  { badge: "Popular", description: "For small teams getting going.", id: "team", name: "Team", price: "$12" },
  { badge: null, description: "Advanced controls and audit logs.", id: "business", name: "Business", price: "$28" },
  { badge: null, description: "Just you, with room to grow.", id: "solo", name: "Solo", price: "$6" },
];

export default function Radio01() {
  const [plan, setPlan] = useState("team");

  return (
    <Card className="w-full max-w-md">
      <CardContent>
        <p className="text-sm font-medium" id="radio-01-label">
          Choose a plan
        </p>
        <RadioGroup
          aria-labelledby="radio-01-label"
          onValueChange={(value) => setPlan(value as string)}
          value={plan}
        >
          {plans.map((item) => (
            <label
              className="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-background p-3 text-sm has-data-checked:border-ring has-data-checked:bg-muted"
              key={item.id}
            >
              <RadioGroupItem value={item.id} />
              <span className="flex flex-1 flex-col gap-0.5">
                <span className="flex items-center gap-2 font-medium">
                  {item.name}
                  {item.badge ? <Badge variant="secondary">{item.badge}</Badge> : null}
                </span>
                <span className="text-muted-foreground">{item.description}</span>
              </span>
              <span className="font-medium">{item.price}</span>
            </label>
          ))}
        </RadioGroup>
      </CardContent>
    </Card>
  );
}
