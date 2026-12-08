"use client";

import { EclipseIcon, XIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/blueprints/ui/button";

export default function Banner09() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="dark bg-muted px-4 py-3 text-foreground md:py-2">
      <div className="flex gap-2 md:items-center">
        <div className="flex grow gap-3 md:items-center">
          <EclipseIcon
            aria-hidden="true"
            className="shrink-0 opacity-60 max-md:mt-0.5"
            size={16}
          />
          <div className="flex grow flex-col justify-between gap-3 md:flex-row md:items-center">
            <p className="text-sm">
              The new release is out. Take a look at what has been added
              to your workspace.
            </p>
            <div className="flex gap-2 max-md:flex-wrap">
              <Button className="text-sm" size="sm">
                Get the app
              </Button>
              <Button className="text-sm" size="sm" variant="outline">
                What changed
              </Button>
            </div>
          </div>
        </div>
        <Button
          aria-label="Dismiss announcement"
          className="group -my-1.5 -me-2 size-8 shrink-0 p-0 hover:bg-transparent"
          onClick={() => setIsVisible(false)}
          variant="ghost"
        >
          <XIcon
            aria-hidden="true"
            className="opacity-60 transition-opacity group-hover:opacity-100"
            size={16}
          />
        </Button>
      </div>
    </div>
  );
}
