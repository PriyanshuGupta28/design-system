import { Info, XIcon } from "lucide-react";
import { Button } from "@/blueprints/ui/button";

export default function Notification17() {
  return (
    // To make the notification fixed, add classes like `fixed bottom-4 right-4` to the container element.
    <div className="z-50 max-w-[400px] rounded-md border bg-background p-4 shadow-lg">
      <div className="flex gap-2">
        <div className="flex grow gap-3">
          <Info
            aria-hidden="true"
            className="mt-0.5 shrink-0 text-blue-500"
            size={16}
          />
          <div className="flex grow flex-col gap-3">
            <div className="space-y-1">
              <p className="font-medium text-sm">
                A tip for your next step.
              </p>
              <p className="text-muted-foreground text-sm">
                This should make the choice in front of you a little easier.
              </p>
            </div>
            <div className="flex gap-2">
              <Button size="sm">Details</Button>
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
    </div>
  );
}
