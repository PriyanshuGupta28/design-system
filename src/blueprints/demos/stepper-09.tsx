import { Shuffle } from "lucide-react";
import {
  Stepper,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperTrigger,
} from "@/blueprints/ui/stepper";

export default function Stepper09() {
  return (
    <div className="mx-auto max-w-xl space-y-8 text-center">
      <Stepper defaultValue={2}>
        <StepperItem className="not-last:flex-1" step={1}>
          <StepperTrigger>
            <StepperIndicator asChild>
              <img
                alt="Joss Calder"
                className="rounded-full"
                height={32}
                src="/media/avatar-40-05.svg"
                width={32}
              />
            </StepperIndicator>
          </StepperTrigger>
          <StepperSeparator />
        </StepperItem>
        <StepperItem className="not-last:flex-1" loading step={2}>
          <StepperTrigger>
            <StepperIndicator />
          </StepperTrigger>
          <StepperSeparator />
        </StepperItem>
        <StepperItem className="not-last:flex-1" step={3}>
          <StepperTrigger>
            <StepperIndicator asChild>
              <Shuffle aria-hidden="true" size={14} />
              <span className="sr-only">Reorder</span>
            </StepperIndicator>
          </StepperTrigger>
        </StepperItem>
      </Stepper>
      <p
        aria-live="polite"
        className="mt-2 text-muted-foreground text-xs"
        role="region"
      >
        Markers mixing photo, spinner and icon
      </p>
    </div>
  );
}
