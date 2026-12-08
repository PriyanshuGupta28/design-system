import { ArchiveIcon } from "lucide-react";
import { Button } from "@/blueprints/ui/button";

export default function Button17() {
  return (
    <Button>
      <ArchiveIcon aria-hidden="true" className="-ms-1 opacity-60" size={16} />
      Stash
    </Button>
  );
}
