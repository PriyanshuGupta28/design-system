"use client";

import { useState } from "react";
import { Badge, Button, Card } from "@/components";
import {
  Stepper,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
} from "@/blueprints/ui/stepper";

const steps = ["Account", "Profile", "Preferences", "Finish"];

export default function Stepper01() {
  const [current, setCurrent] = useState(2);

  return (
    <div className="@container w-full max-w-xl">
    <Card className="w-full" size="md">
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <p className="font-medium text-foreground text-sm">Create your space</p>
          <Badge variant="secondary">
            Step {current} of {steps.length}
          </Badge>
        </div>
        <Stepper onValueChange={setCurrent} value={current}>
          {steps.map((title, index) => {
            const step = index + 1;
            return (
              <StepperItem className="not-last:flex-1" key={title} step={step}>
                <StepperTrigger className="gap-2 rounded">
                  <StepperIndicator />
                  <StepperTitle className="hidden @md:inline">{title}</StepperTitle>
                </StepperTrigger>
                {step < steps.length && <StepperSeparator className="mx-3" />}
              </StepperItem>
            );
          })}
        </Stepper>
        <div className="flex justify-end gap-2">
          <Button
            disabled={current === 1}
            onClick={() => setCurrent((value) => value - 1)}
            size="sm"
            variant="outline"
          >
            Back
          </Button>
          <Button
            disabled={current === steps.length}
            onClick={() => setCurrent((value) => value + 1)}
            size="sm"
          >
            Continue
          </Button>
        </div>
      </div>
    </Card>
    </div>
  );
}
