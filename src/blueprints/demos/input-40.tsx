"use client";

import { useId } from "react";
import { withMask } from "use-mask-input";
import { Input } from "@/blueprints/ui/input";
import { Label } from "@/blueprints/ui/label";

export default function Input40() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Masked field</Label>
      <Input
        id={id}
        placeholder="AB12 CDE"
        ref={(input) => {
          if (input) {
            withMask("AA99 AAA", {
              placeholder: "",
              showMaskOnHover: false,
            })(input);
          }
        }}
        type="text"
      />
      <p
        aria-live="polite"
        className="mt-2 text-muted-foreground text-xs"
        role="region"
      >
        Powered by{" "}
        <a
          className="underline hover:text-foreground"
          href="https://github.com/eduardoborges/use-mask-input"
          rel="noreferrer noopener nofollow"
          target="_blank"
        >
          use-mask-input
        </a>
      </p>
    </div>
  );
}
