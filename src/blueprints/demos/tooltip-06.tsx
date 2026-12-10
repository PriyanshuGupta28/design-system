import { Button } from "@/blueprints/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/blueprints/ui/tooltip";

export default function Tooltip06() {
  return (
    <TooltipProvider delayDuration={0}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button size="sm" variant="outline">
            Pointer
          </Button>
        </TooltipTrigger>
        <TooltipContent data-theme="light" className="border border-border/40 px-2 py-1 text-xs" showArrow={true}>
          This hint points at its trigger
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
