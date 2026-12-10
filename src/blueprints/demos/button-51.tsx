import { ChevronLeftIcon } from "lucide-react";
import { Button } from "@/blueprints/ui/button";

export default function Button51() {
  return (
    <div className="relative inline-flex">
      <Button>
        <span aria-hidden="true" className="w-6" />
        Earlier
      </Button>
      <span className="pointer-events-none absolute inset-y-0 start-0 z-10 flex w-9 items-center justify-center rounded-s-lg border-e border-current/20 bg-ink-foreground/15 text-ink-foreground">
        <ChevronLeftIcon aria-hidden="true" className="opacity-60" size={16} />
      </span>
    </div>
  );
}
