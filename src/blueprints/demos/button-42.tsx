import { FlipHorizontalIcon, FlipVerticalIcon } from "lucide-react";
import { Button } from "@/blueprints/ui/button";

export default function Button42() {
  return (
    <div className="inline-flex -space-x-px rounded-md shadow-xs rtl:space-x-reverse">
      <Button
        aria-label="Mirror left to right"
        className="rounded-none shadow-none first:rounded-s-md last:rounded-e-md focus-visible:z-10"
        size="icon"
        variant="outline"
      >
        <FlipHorizontalIcon aria-hidden="true" size={16} />
      </Button>
      <Button
        aria-label="Mirror top to bottom"
        className="rounded-none shadow-none first:rounded-s-md last:rounded-e-md focus-visible:z-10"
        size="icon"
        variant="outline"
      >
        <FlipVerticalIcon aria-hidden="true" size={16} />
      </Button>
    </div>
  );
}
