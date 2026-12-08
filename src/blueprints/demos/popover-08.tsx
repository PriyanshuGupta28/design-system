"use client";

import { useState } from "react";
import { Button } from "@/blueprints/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/blueprints/ui/popover";

const tips = [
  {
    description:
      "This is your fresh workspace. Projects, recent activity and settings all live here.",
    title: "Welcome aboard",
  },
  {
    description:
      "The toolbar at the top lets you start a project, add teammates or open settings.",
    title: "Toolbar",
  },
  {
    description:
      "Select the help icon in the upper right corner to reach guides and answers.",
    title: "Stuck?",
  },
];

export default function Popover08() {
  const [currentTip, setCurrentTip] = useState(0);

  const handleNavigation = () => {
    if (currentTip === tips.length - 1) {
      setCurrentTip(0);
    } else {
      setCurrentTip(currentTip + 1);
    }
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Hint-style with steps</Button>
      </PopoverTrigger>
      <PopoverContent className="max-w-[280px] py-3 shadow-none" side="top">
        <div className="space-y-3">
          <div className="space-y-1">
            <p className="font-medium text-[13px]">{tips[currentTip].title}</p>
            <p className="text-muted-foreground text-xs">
              {tips[currentTip].description}
            </p>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-muted-foreground text-xs">
              {currentTip + 1}/{tips.length}
            </span>
            <button
              className="font-medium text-xs hover:underline"
              onClick={handleNavigation}
              type="button"
            >
              {currentTip === tips.length - 1 ? "Replay" : "Continue"}
            </button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
