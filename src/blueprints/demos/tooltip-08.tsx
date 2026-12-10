import { GlobeIcon } from "lucide-react";
import { Button } from "@/blueprints/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/blueprints/ui/tooltip";

export default function Tooltip08() {
  return (
    <TooltipProvider delayDuration={0}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button size="sm" variant="outline">
            Globe
          </Button>
        </TooltipTrigger>
        <TooltipContent data-theme="light" className="border border-border/40 py-3">
          <div className="flex gap-3">
            <GlobeIcon
              aria-hidden="true"
              className="mt-0.5 shrink-0 opacity-60"
              size={16}
            />
            <div className="space-y-1">
              <p className="font-medium text-[13px]">
                Headline with a symbol
              </p>
              <p className="text-background/70 text-xs">
                Hints can carry a symbol, a title and a short note, and
                they sit wherever you place them.
              </p>
            </div>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
