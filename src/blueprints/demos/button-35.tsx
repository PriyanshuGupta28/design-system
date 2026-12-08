"use client";

import { PlusIcon } from "lucide-react";
import { Button } from "@/blueprints/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/blueprints/ui/tooltip";

export default function Button35() {
  return (
    <TooltipProvider delayDuration={0}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button aria-label="Add new item" size="icon" variant="outline">
            <PlusIcon aria-hidden="true" size={16} />
          </Button>
        </TooltipTrigger>
        <TooltipContent className="px-2 py-1 text-xs">Helpful hint</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
