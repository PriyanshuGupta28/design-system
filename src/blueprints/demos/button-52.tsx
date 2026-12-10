import { ChevronRightIcon } from "lucide-react";
import { Button } from "@/blueprints/ui/button";

export default function Button52() {
  return (
    <div className="relative inline-flex">
      <Button>
        Later
        <span aria-hidden="true" className="w-6" />
      </Button>
      <span className="pointer-events-none absolute inset-y-0 end-0 z-10 flex w-9 items-center justify-center rounded-e-lg border-s border-current/20 bg-ink-foreground/15 text-ink-foreground">
        <ChevronRightIcon aria-hidden="true" className="opacity-60" size={16} />
      </span>
    </div>
  );
}
