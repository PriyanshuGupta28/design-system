"use client";

import { BookmarkIcon } from "lucide-react";
import { useState } from "react";
import { Toggle } from "@/blueprints/ui/toggle";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/blueprints/ui/tooltip";

export default function Button37() {
  const [bookmarked, setBookmarked] = useState<boolean>(false);
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <div>
            <Toggle
              aria-label="Save for later"
              className="group size-9 p-0 hover:bg-indigo-50 hover:text-indigo-500 data-pressed:bg-indigo-50 data-pressed:text-indigo-500"
              onPressedChange={setBookmarked}
              pressed={bookmarked}
            >
              <BookmarkIcon aria-hidden="true" size={16} />
            </Toggle>
          </div>
        </TooltipTrigger>
        <TooltipContent className="px-2 py-1 text-xs">
          <p>{bookmarked ? "Unsave" : "Save for later"}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
