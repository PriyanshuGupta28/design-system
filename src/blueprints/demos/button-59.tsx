"use client";

import { ChevronDownIcon, ChevronUpIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/blueprints/ui/button";

export default function Button59() {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const toggleExpand = () => {
    setIsExpanded((prevState) => !prevState);
  };

  return (
    <Button
      aria-controls="expandable-content"
      aria-expanded={isExpanded}
      className="gap-1"
      onClick={toggleExpand}
      variant="ghost" // Use this ID on the element that this button controls
    >
      {isExpanded ? "Fewer details" : "More details"}
      {isExpanded ? (
        <ChevronUpIcon aria-hidden="true" className="-me-1" size={16} />
      ) : (
        <ChevronDownIcon aria-hidden="true" className="-me-1" size={16} />
      )}
    </Button>
  );
}
