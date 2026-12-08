import { ArrowRightIcon } from "lucide-react";
import { Button } from "@/blueprints/ui/button";

export default function Button22() {
  return (
    <Button className="group">
      Proceed
      <ArrowRightIcon
        aria-hidden="true"
        className="-me-1 opacity-60 transition-transform group-hover:translate-x-0.5"
        size={16}
      />
    </Button>
  );
}
