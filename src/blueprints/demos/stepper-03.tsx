"use client";

import { useState } from "react";
import { Badge, Button } from "@/components";
import {
  Stepper,
  StepperIndicator,
  StepperItem,
  StepperTrigger,
} from "@/blueprints/ui/stepper";

const phases = ["Draft", "Review", "Approve", "Ship", "Retro"];

export default function Stepper03() {
  const [current, setCurrent] = useState(3);

  return (
    <div className="w-full max-w-md space-y-4">
      <Stepper className="gap-1" onValueChange={setCurrent} value={current}>
        {phases.map((phase, index) => {
          const step = index + 1;
          return (
            <StepperItem className="flex-1" key={phase} step={step}>
              <StepperTrigger
                asChild
                className="w-full flex-col items-start gap-2"
              >
                <StepperIndicator
                  asChild
                  className="h-1.5 w-full rounded-full bg-border"
                >
                  <span className="sr-only">{phase}</span>
                </StepperIndicator>
              </StepperTrigger>
            </StepperItem>
          );
        })}
      </Stepper>
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Badge variant={current === phases.length ? "success" : "secondary"}>
            {current === phases.length ? "Wrapping up" : "In progress"}
          </Badge>
          <p aria-live="polite" className="text-muted-foreground text-sm">
            {phases[current - 1]}
          </p>
        </div>
        <Button
          disabled={current === phases.length}
          onClick={() => setCurrent((value) => value + 1)}
          size="sm"
          variant="outline"
        >
          Mark done
        </Button>
      </div>
    </div>
  );
}
