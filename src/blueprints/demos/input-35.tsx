"use client";

import { useId } from "react";
import { usePaymentInputs } from "react-payment-inputs";
import { Input } from "@/blueprints/ui/input";
import { Label } from "@/blueprints/ui/label";

export default function Input35() {
  const id = useId();
  const { getCVCProps } = usePaymentInputs();

  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={`cvc-${id}`}>Security code</Label>
      <Input
        {...getCVCProps()}
        className="[direction:inherit]"
        id={`cvc-${id}`}
      />
      <p
        aria-live="polite"
        className="mt-2 text-muted-foreground text-xs"
        role="region"
      >
        Powered by{" "}
        <a
          className="underline hover:text-foreground"
          href="https://github.com/medipass/react-payment-inputs"
          rel="noreferrer noopener nofollow"
          target="_blank"
        >
          React Payment Inputs
        </a>
      </p>
    </div>
  );
}
