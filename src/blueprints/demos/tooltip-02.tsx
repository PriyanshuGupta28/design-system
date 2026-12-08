import { Button, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components";

export default function Tooltip02() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger
          render={<span className="inline-flex rounded-lg outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50" tabIndex={0} />}
        >
          <Button aria-describedby="publish-reason" disabled>
            Publish
          </Button>
        </TooltipTrigger>
        <TooltipContent id="publish-reason">Add a title and a cover image to publish.</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
