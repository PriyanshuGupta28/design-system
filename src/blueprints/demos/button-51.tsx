import { ChevronLeftIcon } from "lucide-react";
import { Button } from "@/blueprints/ui/button";

export default function Button51() {
  return (
    <Button className="relative ps-12">
      Earlier
      <span className="pointer-events-none absolute inset-y-0 start-0 flex w-9 items-center justify-center bg-primary-foreground/15">
        <ChevronLeftIcon aria-hidden="true" className="opacity-60" size={16} />
      </span>
    </Button>
  );
}
