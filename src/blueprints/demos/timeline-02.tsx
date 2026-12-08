"use client";

import { useState } from "react";
import { Button } from "@/components";
import {
  Timeline,
  TimelineContent,
  TimelineHeader,
  TimelineIndicator,
  TimelineItem,
  TimelineSeparator,
  TimelineTitle,
} from "@/blueprints/ui/timeline";

const stages = [
  { id: 1, note: "We have your order.", title: "Placed" },
  { id: 2, note: "Packed at the Linden depot.", title: "Packed" },
  { id: 3, note: "With the courier.", title: "On the way" },
  { id: 4, note: "Left at your door.", title: "Delivered" },
];

export default function Timeline02() {
  const [step, setStep] = useState(2);

  return (
    <div className="w-full max-w-xl space-y-5">
      <Timeline onValueChange={setStep} orientation="horizontal" value={step}>
        {stages.map((stage) => (
          <TimelineItem key={stage.id} step={stage.id}>
            <TimelineHeader>
              <TimelineSeparator />
              <TimelineTitle>{stage.title}</TimelineTitle>
              <TimelineIndicator />
            </TimelineHeader>
            <TimelineContent>{stage.note}</TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
      <div className="flex gap-2">
        <Button disabled={step <= 1} onClick={() => setStep(step - 1)} size="sm" variant="outline">
          Back
        </Button>
        <Button disabled={step >= stages.length} onClick={() => setStep(step + 1)} size="sm" variant="secondary">
          Advance
        </Button>
      </div>
    </div>
  );
}
