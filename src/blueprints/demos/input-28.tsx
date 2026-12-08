"use client";

import { Label } from "react-aria-components";
import { DateInput, TimeField } from "@/blueprints/ui/datefield-rac";

export default function Input28() {
  return (
    <TimeField className="*:not-first:mt-2">
      <Label className="font-medium text-foreground text-sm">Clock time</Label>
      <DateInput />
      <p
        aria-live="polite"
        className="mt-2 text-muted-foreground text-xs"
        role="region"
      >
        Powered by{" "}
        <a
          className="underline hover:text-foreground"
          href="https://react-spectrum.adobe.com/react-aria/DateField.html"
          rel="noreferrer noopener nofollow"
          target="_blank"
        >
          React Aria
        </a>
      </p>
    </TimeField>
  );
}
