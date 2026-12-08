"use client";

import { Label } from "react-aria-components";
import { DateField, DateInput } from "@/blueprints/ui/datefield-rac";

export default function Input31() {
  return (
    <DateField className="*:not-first:mt-2" granularity="minute" hourCycle={24}>
      <Label className="font-medium text-foreground text-sm">
        Date plus time
      </Label>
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
    </DateField>
  );
}
