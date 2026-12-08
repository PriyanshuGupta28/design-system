import { Button } from "@/blueprints/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/blueprints/ui/tooltip";

export default function Tooltip09() {
  return (
    <TooltipProvider delayDuration={0}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button size="sm" variant="outline">
            Picture
          </Button>
        </TooltipTrigger>
        <TooltipContent className="py-3">
          <div className="space-y-2">
            <img
              alt="Preview"
              className="w-full rounded"
              height={216}
              src="/media/dialog-content.svg"
              width={382}
            />
            <div className="space-y-1">
              <p className="font-medium text-[13px]">
                Headline with a preview
              </p>
              <p className="text-muted-foreground text-xs">
                Hints can show a picture, a title and a short note, and
                they sit wherever you place them.
              </p>
            </div>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
