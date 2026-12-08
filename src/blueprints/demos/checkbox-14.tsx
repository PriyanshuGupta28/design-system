"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Checkbox } from "@/blueprints/ui/checkbox";
import { Input } from "@/blueprints/ui/input";
import { Label } from "@/blueprints/ui/label";

export default function Checkbox14() {
  const checkboxId = useId();
  const inputId = useId();
  const [checked, setChecked] = useState<boolean | "indeterminate">(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (checked === true && inputRef.current) {
      inputRef.current.focus();
    }
  }, [checked]);

  return (
    <div>
      <div className="flex items-start gap-2">
        <Checkbox
          aria-controls={inputId}
          aria-describedby={`${checkboxId}-description`}
          checked={checked}
          id={checkboxId}
          onCheckedChange={setChecked}
        />
        <div className="grow">
          <div className="grid gap-2">
            <Label htmlFor={checkboxId}>Option that reveals a field</Label>
            <p
              className="text-muted-foreground text-xs"
              id={`${checkboxId}-description`}
            >
              Tick it to open an extra input below.
            </p>
          </div>
          {/* Expandable field */}
          <div
            aria-labelledby={checkboxId}
            className="grid transition-all ease-in-out data-[state=collapsed]:grid-rows-[0fr] data-[state=expanded]:grid-rows-[1fr] data-[state=collapsed]:opacity-0 data-[state=expanded]:opacity-100"
            data-state={checked ? "expanded" : "collapsed"}
            id={inputId}
            role="region"
          >
            <div className="pointer-events-none -m-2 overflow-hidden p-2">
              <div className="pointer-events-auto mt-3">
                <Input
                  aria-label="Extra notes"
                  disabled={!checked}
                  id="checkbox-11-additional-info"
                  placeholder="Add a few words"
                  ref={inputRef}
                  type="text"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
