import { Button } from "@/blueprints/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/blueprints/ui/popover";

export default function Popover07() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Hint-style popover</Button>
      </PopoverTrigger>
      <PopoverContent className="max-w-[280px] py-3 shadow-none" side="top">
        <div className="space-y-3">
          <div className="space-y-1">
            <p className="font-medium text-[13px]">Popover containing a button</p>
            <p className="text-muted-foreground text-xs">
              This panel borrows the look of a tooltip. It has to stay a popover because it holds a button you can press.
            </p>
          </div>
          <Button className="h-7 px-2" size="sm">
            Learn more
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
