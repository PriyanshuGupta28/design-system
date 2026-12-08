import { ChevronLeftIcon } from "lucide-react";
import { Button } from "@/blueprints/ui/button";

export default function Button60() {
  return (
    <Button className="gap-1" variant="link">
      <ChevronLeftIcon aria-hidden="true" className="opacity-60" size={16} />
      Return
    </Button>
  );
}
