import { LoaderCircleIcon } from "lucide-react";
import { Button } from "@/blueprints/ui/button";

export default function Button26() {
  return (
    <Button disabled>
      <LoaderCircleIcon
        aria-hidden="true"
        className="-ms-1 animate-spin"
        size={16}
      />
      Saving
    </Button>
  );
}
