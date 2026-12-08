import { Button } from "@/blueprints/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/blueprints/ui/tooltip";

export default function Tooltip04() {
  return (
    <TooltipProvider delayDuration={0}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button size="sm" variant="outline">
            Compact
          </Button>
        </TooltipTrigger>
        <TooltipContent className="px-2 py-1 text-xs">
          A short, plain hint
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
