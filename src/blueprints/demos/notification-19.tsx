import { RefreshCwIcon, XIcon } from "lucide-react";
import { Button } from "@/blueprints/ui/button";

export default function Notification19() {
  return (
    // To make the notification fixed, add classes like `fixed bottom-4 right-4` to the container element.
    <div className="z-50 max-w-[400px] rounded-md border bg-background p-4 shadow-lg">
      <div className="flex gap-3">
        <div
          aria-hidden="true"
          className="flex size-9 shrink-0 items-center justify-center rounded-full border"
        >
          <RefreshCwIcon className="opacity-60" size={16} />
        </div>
        <div className="flex grow flex-col gap-3">
          <div className="space-y-1">
            <p className="font-medium text-sm">Release 2.3 is ready to install.</p>
            <p className="text-muted-foreground text-sm">
              It fixes a handful of bugs and makes everything feel quicker.
            </p>
          </div>
          <div className="flex gap-2">
            <Button size="sm">Update now</Button>
            <Button size="sm" variant="link">
              Not now
            </Button>
          </div>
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
