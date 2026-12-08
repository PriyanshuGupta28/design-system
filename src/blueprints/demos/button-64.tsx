import { ChevronRightIcon } from "lucide-react";
import { Button } from "@/blueprints/ui/button";

export default function Button64() {
  return (
    <Button className="group h-auto gap-4 py-3 text-left" variant="outline">
      <div className="space-y-1">
        <h3>Harbor Studio</h3>
        <p className="whitespace-break-spaces font-normal text-muted-foreground">
          Suggestions for your shortlist
        </p>
      </div>
      <ChevronRightIcon
        aria-hidden="true"
        className="opacity-60 transition-transform group-hover:translate-x-0.5"
        size={16}
      />
    </Button>
  );
}
