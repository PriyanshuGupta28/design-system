import {
  Stepper,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
} from "@/blueprints/ui/stepper";

const steps = [
  {
    description: "Name your workspace",
    step: 1,
    title: "Set up",
  },
  {
    description: "Invite the team",
    step: 2,
    title: "Connect",
  },
  {
    description: "Go live",
    step: 3,
    title: "Publish",
  },
];

export default function Stepper16() {
  return (
    <div className="space-y-8 text-center">
      <Stepper defaultValue={2}>
        {steps.map(({ step, title, description }) => (
          <StepperItem
            className="not-last:flex-1 max-md:items-start"
            key={step}
            step={step}
          >
            <StepperTrigger className="gap-4 rounded max-md:flex-col">
              <StepperIndicator />
              <div className="text-center md:-order-1 md:text-left">
                <StepperTitle>{title}</StepperTitle>
                <StepperDescription className="max-sm:hidden">
                  {description}
                </StepperDescription>
              </div>
            </StepperTrigger>
            {step < steps.length && (
              <StepperSeparator className="max-md:mt-3.5 md:mx-4" />
            )}
          </StepperItem>
        ))}
      </Stepper>
      <p
        aria-live="polite"
        className="mt-2 text-muted-foreground text-xs"
        role="region"
      >
        Titles and notes beside each marker
      </p>
    </div>
  );
}
