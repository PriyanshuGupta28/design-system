import { PlusIcon } from "lucide-react";
import { Button } from "@/blueprints/ui/button";

export default function Button33() {
  return (
    <Button
      aria-label="Create entry"
      className="rounded-full"
      size="icon"
      variant="outline"
    >
      <PlusIcon aria-hidden="true" size={16} />
    </Button>
  );
}
