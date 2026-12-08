import { Button } from "@/blueprints/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/blueprints/ui/tooltip";

export default function Tooltip12() {
  return (
    <TooltipProvider delayDuration={0}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button size="sm" variant="outline">
            Graph
          </Button>
        </TooltipTrigger>
        <TooltipContent className="py-2">
          <div className="space-y-2">
            <div className="font-medium text-[13px]">Thursday, Mar 6</div>
            <div className="flex items-center gap-2 text-xs">
              <svg
                aria-hidden="true"
                className="shrink-0 text-indigo-500"
                fill="currentColor"
                height="8"
                viewBox="0 0 8 8"
                width="8"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="4" cy="4" r="4" />
              </svg>
              <span className="flex grow gap-2">
                Orders <span className="ml-auto">$52</span>
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <svg
                aria-hidden="true"
                className="shrink-0 text-purple-500"
                fill="currentColor"
                height="8"
                viewBox="0 0 8 8"
                width="8"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="4" cy="4" r="4" />
              </svg>
              <span className="flex grow gap-2">
                Income <span className="ml-auto">$88</span>
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <svg
                aria-hidden="true"
                className="shrink-0 text-rose-500"
                fill="currentColor"
                height="8"
                viewBox="0 0 8 8"
                width="8"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="4" cy="4" r="4" />
              </svg>
              <span className="flex grow gap-2">
                Spend <span className="ml-auto">$365</span>
              </span>
            </div>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
