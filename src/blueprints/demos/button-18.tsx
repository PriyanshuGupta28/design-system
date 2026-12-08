import { TrashIcon } from "lucide-react";
import { Button } from "@/blueprints/ui/button";

export default function Button18() {
  return (
    <Button variant="destructive">
      <TrashIcon aria-hidden="true" className="-ms-1 opacity-60" size={16} />
      Delete
    </Button>
  );
}
