import { SquareArrowOutUpRightIcon } from "lucide-react";
import { Button } from "@/blueprints/ui/button";

export default function Button48() {
  return (
    <div className="inline-flex -space-x-px rounded-md shadow-xs rtl:space-x-reverse">
      <Button
        className="rounded-none shadow-none first:rounded-s-md last:rounded-e-md focus-visible:z-10"
        variant="outline"
      >
        Peek
      </Button>
      <Button
        aria-label="Visit page"
        className="rounded-none shadow-none first:rounded-s-md last:rounded-e-md focus-visible:z-10"
        size="icon"
        variant="outline"
      >
        <SquareArrowOutUpRightIcon aria-hidden="true" size={16} />
      </Button>
    </div>
  );
}
