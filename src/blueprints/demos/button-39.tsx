import { ChevronDownIcon, ChevronUpIcon } from "lucide-react";
import { Button } from "@/blueprints/ui/button";

export default function Button39() {
  return (
    <div className="inline-flex -space-x-px rounded-full shadow-xs rtl:space-x-reverse">
      <Button
        aria-label="Vote up"
        className="rounded-none shadow-none first:rounded-s-full last:rounded-e-full focus-visible:z-10"
        size="icon"
      >
        <ChevronUpIcon aria-hidden="true" size={16} />
      </Button>
      <span className="flex items-center border-y border-border bg-surface px-2 font-medium text-foreground text-sm">
        235
      </span>
      <Button
        aria-label="Vote down"
        className="rounded-none shadow-none first:rounded-s-full last:rounded-e-full focus-visible:z-10"
        size="icon"
      >
        <ChevronDownIcon aria-hidden="true" size={16} />
      </Button>
    </div>
  );
}
