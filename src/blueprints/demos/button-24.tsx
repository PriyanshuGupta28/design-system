import { ChevronDownIcon } from "lucide-react";
import { Button } from "@/blueprints/ui/button";

export default function Button24() {
  return (
    <Button>
      Expand
      <ChevronDownIcon
        aria-hidden="true"
        className="-me-1 opacity-60"
        size={16}
      />
    </Button>
  );
}
