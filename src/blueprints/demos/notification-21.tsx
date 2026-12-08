import { RadioIcon, XIcon } from "lucide-react";
import { Button } from "@/blueprints/ui/button";

export default function Notification21() {
  return (
    // To make the notification fixed, add classes like `fixed bottom-4 right-4` to the container element.
    <div className="z-50 max-w-[400px] rounded-md border bg-background p-4 shadow-lg">
      <div className="flex items-center gap-2">
        <div
          aria-hidden="true"
          className="flex size-9 shrink-0 items-center justify-center rounded-full border"
        >
          <RadioIcon className="opacity-60" size={16} />
        </div>
        <div className="flex grow items-center gap-12">
          <div className="space-y-1">
            <p className="font-medium text-sm">Starts in 2 days</p>
            <p className="text-muted-foreground text-xs">
              March 14 at 6:30 PM.
            </p>
          </div>
          <Button size="sm">Remind me</Button>
        </div>
        <Button
          aria-label="Dismiss message"
          className="group -my-1.5 -me-2 size-8 shrink-0 p-0 hover:bg-transparent"
          variant="ghost"
        >
          <XIcon
            aria-hidden="true"
            className="opacity-60 transition-opacity group-hover:opacity-100"
            size={16}
          />
        </Button>
      </div>
    </div>
  );
}
