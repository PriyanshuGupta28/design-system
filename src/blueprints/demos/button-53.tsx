import { ThumbsUpIcon } from "lucide-react";
import { Button } from "@/blueprints/ui/button";

export default function Button53() {
  return (
    <Button className="py-0 pe-0" variant="outline">
      <ThumbsUpIcon aria-hidden="true" className="opacity-60" size={16} />
      Cheer
      <span className="relative ms-1 inline-flex h-full items-center justify-center rounded-full px-3 font-medium text-muted-foreground text-xs before:absolute before:inset-0 before:left-0 before:w-px before:bg-input">
        86
      </span>
    </Button>
  );
}
