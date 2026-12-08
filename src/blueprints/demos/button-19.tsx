import { XIcon } from "lucide-react";
import { Button } from "@/blueprints/ui/button";

export default function Button19() {
  return (
    <Button variant="secondary">
      <XIcon aria-hidden="true" className="-ms-1 opacity-60" size={16} />
      Dismiss
    </Button>
  );
}
