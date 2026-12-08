"use client";

import { RocketIcon, XIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/blueprints/ui/button";

export default function Banner12() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="dark bg-muted px-4 py-3 text-foreground">
      <div className="flex gap-2 md:items-center">
        <div className="flex grow gap-3 md:items-center">
          <div
            aria-hidden="true"
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/15 max-md:mt-0.5"
          >
            <RocketIcon className="opacity-80" size={16} />
          </div>
          <div className="flex grow flex-col justify-between gap-3 md:flex-row md:items-center">
            <div className="space-y-0.5">
              <p className="font-medium text-sm">
                Get more done with Lumen Studio
              </p>
              <p className="text-muted-foreground text-sm">
                Shared boards are now available. Give them a go and tell us
                how they work for you.
              </p>
            </div>
            <div className="flex gap-2 max-md:flex-wrap">
              <Button className="text-sm" size="sm">
                Open boards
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
