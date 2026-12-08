import { Input, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components";
import { InfoIcon } from "@/icons";

export default function Tooltip03() {
  return (
    <TooltipProvider>
      <div className="w-full max-w-xs space-y-1.5">
        <div className="flex items-center gap-1.5">
          <label className="font-medium text-foreground text-sm" htmlFor="handle-input">
            Public handle
          </label>
          <Tooltip>
            <TooltipTrigger
              aria-label="About public handles"
              className="inline-flex size-5 items-center justify-center rounded-full text-muted-foreground outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              <InfoIcon aria-hidden="true" className="size-4" />
            </TooltipTrigger>
            <TooltipContent className="max-w-56">
              Shown on your profile page. Letters, numbers and dashes only.
            </TooltipContent>
          </Tooltip>
        </div>
        <Input id="handle-input" placeholder="maren-holt" />
      </div>
    </TooltipProvider>
  );
}
