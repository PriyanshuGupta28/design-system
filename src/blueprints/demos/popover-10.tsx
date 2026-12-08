"use client";

import {
  RiCodeFill,
  RiFacebookFill,
  RiMailLine,
  RiTwitterXFill,
} from "@remixicon/react";
import { CheckIcon, CopyIcon } from "lucide-react";
import { useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/blueprints/ui/button";
import { Input } from "@/blueprints/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/blueprints/ui/popover";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/blueprints/ui/tooltip";

export default function Popover10() {
  const id = useId();
  const [copied, setCopied] = useState<boolean>(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleCopy = () => {
    if (inputRef.current) {
      navigator.clipboard.writeText(inputRef.current.value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline">Pass on</Button>
        </PopoverTrigger>
        <PopoverContent className="w-72">
          <div className="flex flex-col gap-3 text-center">
            <div className="font-medium text-sm">Share snippet</div>
            <div className="flex flex-wrap justify-center gap-2">
              <Button aria-label="Embed code" size="icon" variant="outline">
                <RiCodeFill aria-hidden="true" size={16} />
              </Button>
              <Button
                aria-label="Post to X"
                size="icon"
                variant="outline"
              >
                <RiTwitterXFill aria-hidden="true" size={16} />
              </Button>
              <Button
                aria-label="Post to Facebook feed"
                size="icon"
                variant="outline"
              >
                <RiFacebookFill aria-hidden="true" size={16} />
              </Button>
              <Button
                aria-label="Send in an email"
                size="icon"
                variant="outline"
              >
                <RiMailLine aria-hidden="true" size={16} />
              </Button>
            </div>
            <div className="space-y-2">
              <div className="relative">
                <Input
                  aria-label="Page link"
                  className="pe-9"
                  defaultValue="/blueprints/Avx8HD"
                  id={id}
                  readOnly
                  ref={inputRef}
                  type="text"
                />
                <TooltipProvider delayDuration={0}>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        aria-label={copied ? "Link copied" : "Copy link"}
                        className="absolute inset-y-0 end-0 flex h-full w-9 items-center justify-center rounded-e-md text-muted-foreground/80 outline-none transition-[color,box-shadow] hover:text-foreground focus:z-10 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed"
                        disabled={copied}
                        onClick={handleCopy}
                        type="button"
                      >
                        <div
                          className={cn(
                            "transition-all",
                            copied
                              ? "scale-100 opacity-100"
                              : "scale-0 opacity-0",
                          )}
                        >
                          <CheckIcon
                            aria-hidden="true"
                            className="stroke-emerald-500"
                            size={16}
                          />
                        </div>
                        <div
                          className={cn(
                            "absolute transition-all",
                            copied
                              ? "scale-0 opacity-0"
                              : "scale-100 opacity-100",
                          )}
                        >
                          <CopyIcon aria-hidden="true" size={16} />
                        </div>
                      </button>
                    </TooltipTrigger>
                    <TooltipContent className="px-2 py-1 text-xs">
                      Copy link
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
