import { StarIcon } from "lucide-react";
import { Button } from "@/blueprints/ui/button";

export default function Button54() {
  return (
    <Button>
      <StarIcon aria-hidden="true" className="-ms-1 opacity-60" size={16} />
      <span className="flex items-baseline gap-2">
        Favourite
        <span className="text-xs opacity-60">729</span>
      </span>
    </Button>
  );
}
