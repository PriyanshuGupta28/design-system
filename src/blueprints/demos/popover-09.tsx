"use client";

import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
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
  {
    description:
      "Press ⌘K to bring up the command palette, then use the arrow keys and Enter to pick an action.",
    title: "Shortcuts",
  },
  {
    description:
      "Turn on alerts to hear about project changes, teammate activity and upcoming due dates.",
    title: "Keep up",
  },
];

export default function Popover09() {
  const [currentTip, setCurrentTip] = useState(0);

  const handleNext = () => {
    if (currentTip < tips.length - 1) {
      setCurrentTip(currentTip + 1);
    }
  };

  const handlePrev = () => {
    if (currentTip > 0) {
      setCurrentTip(currentTip - 1);
    }
  };

  const isFirstTip = currentTip === 0;
  const isLastTip = currentTip === tips.length - 1;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Hint-style with arrows</Button>
      </PopoverTrigger>
      <PopoverContent className="max-w-[280px] py-3 shadow-none" side="top">
        <div className="space-y-3">
          <div className="space-y-1">
            <p className="font-medium text-[13px]">{tips[currentTip].title}</p>
            <p className="text-muted-foreground text-xs">
              {tips[currentTip].description}
            </p>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground text-xs">
              {currentTip + 1}/{tips.length}
            </span>
            <div className="flex gap-0.5">
              <Button
                aria-label="Earlier hint"
                className="size-6"
                disabled={isFirstTip}
                onClick={handlePrev}
                size="icon"
                variant="ghost"
              >
                <ArrowLeftIcon aria-hidden="true" size={14} />
              </Button>
              <Button
                aria-label="Later hint"
                className="size-6"
                disabled={isLastTip}
                onClick={handleNext}
                size="icon"
                variant="ghost"
              >
                <ArrowRightIcon aria-hidden="true" size={14} />
              </Button>
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
