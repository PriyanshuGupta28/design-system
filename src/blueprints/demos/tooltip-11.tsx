import { Button } from "@/blueprints/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/blueprints/ui/tooltip";

export default function Tooltip11() {
  return (
    <TooltipProvider delayDuration={0}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button size="sm" variant="outline">
            Summary
          </Button>
        </TooltipTrigger>
        <TooltipContent className="py-3">
          <ul className="grid gap-3 text-xs">
            <li className="grid gap-0.5">
              <span className="text-muted-foreground">State</span>
              <span className="font-medium">Finished</span>
            </li>
            <li className="grid gap-0.5">
              <span className="text-muted-foreground">Test Reach</span>
              <span className="font-medium">91.8%</span>
            </li>
            <li className="grid gap-0.5">
              <span className="text-muted-foreground">Last Release</span>
              <span className="font-medium">Today at 09:15</span>
            </li>
            <li className="grid gap-0.5">
              <span className="text-muted-foreground">Speed Rating</span>
              <span className="font-medium">95/100</span>
            </li>
          </ul>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
