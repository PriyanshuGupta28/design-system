"use client";

import { useState } from "react";
import { Button } from "@/components";
import {
  Stepper,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
} from "@/blueprints/ui/stepper";

const stages = [
  { note: "We have your order.", title: "Received" },
  { note: "Wrapped by hand at the studio.", title: "Packed" },
  { note: "With the courier, due Thursday.", title: "On the way" },
  { note: "Left at your door.", title: "Delivered" },
];

export default function Stepper02() {
  const [current, setCurrent] = useState(2);

  return (
    <div className="w-full max-w-xs space-y-6">
      <Stepper orientation="vertical" value={current}>
        {stages.map(({ note, title }, index) => {
          const step = index + 1;
          return (
            <StepperItem
              className="relative not-last:flex-1 items-start"
              key={title}
              step={step}
            >
              <StepperTrigger className="pointer-events-none items-start rounded pb-8 last:pb-0" tabIndex={-1}>
                <StepperIndicator />
                <div className="mt-0.5 space-y-0.5 px-2 text-left">
                  <StepperTitle>{title}</StepperTitle>
                  <StepperDescription>{note}</StepperDescription>
                </div>
              </StepperTrigger>
              {step < stages.length && (
                <StepperSeparator className="absolute inset-y-0 top-[calc(1.5rem+0.125rem)] left-3 -order-1 m-0 -translate-x-1/2 group-data-[orientation=vertical]/stepper:h-[calc(100%-1.5rem-0.25rem)]" />
              )}
            </StepperItem>
          );
        })}
      </Stepper>
      <Button
        disabled={current === stages.length}
        onClick={() => setCurrent((value) => value + 1)}
        size="sm"
        variant="secondary"
      >
        Advance the parcel
      </Button>
    </div>
  );
}
