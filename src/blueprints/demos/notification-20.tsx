import { XIcon } from "lucide-react";
import { Button } from "@/blueprints/ui/button";

export default function Notification20() {
  return (
    // To make the notification fixed, add classes like `fixed bottom-4 right-4` to the container element.
    <div className="z-50 max-w-[400px] rounded-md border bg-background p-4 shadow-lg">
      <div className="flex gap-3">
        <img
          alt="Maren Holt"
          className="size-9 rounded-full"
          height={32}
          src="/media/avatar-32-01.svg"
          width={32}
        />
        <div className="flex grow flex-col gap-3">
          <div className="space-y-1">
            <p className="text-muted-foreground text-sm">
              <a
                className="font-medium text-foreground hover:underline"
                href="#"
              >
                Maren Holt
              </a>{" "}
              tagged you in{" "}
              <a
                className="font-medium text-foreground hover:underline"
                href="#"
              >
                spring-launch-notes
              </a>
              .
            </p>
            <p className="text-muted-foreground text-xs">5 min ago</p>
          </div>
          <div className="flex gap-2">
            <Button size="sm">Approve</Button>
            <Button size="sm" variant="outline">
              Ignore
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
