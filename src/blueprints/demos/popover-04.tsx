import { ListFilterIcon } from "lucide-react";
import { useId } from "react";
import { Button } from "@/blueprints/ui/button";
import { Checkbox } from "@/blueprints/ui/checkbox";
import { Label } from "@/blueprints/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/blueprints/ui/popover";

export default function Popover04() {
  const id = useId();
  return (
    <div className="flex flex-col gap-4">
      <Popover>
        <PopoverTrigger asChild>
          <Button aria-label="Refine" size="icon" variant="outline">
            <ListFilterIcon aria-hidden="true" size={16} />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-36 p-3">
          <div className="space-y-3">
            <div className="font-medium text-muted-foreground text-xs">
              Refine
            </div>
            <form>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Checkbox id={`${id}-1`} />
                  <Label className="font-normal" htmlFor={`${id}-1`}>
                    Live view
                  </Label>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox id={`${id}-2`} />
                  <Label className="font-normal" htmlFor={`${id}-2`}>
                    Best sources
                  </Label>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox id={`${id}-3`} />
                  <Label className="font-normal" htmlFor={`${id}-3`}>
                    Recent purchases
                  </Label>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox id={`${id}-4`} />
                  <Label className="font-normal" htmlFor={`${id}-4`}>
                    Overall spend
                  </Label>
                </div>
              </div>
              <div
                aria-orientation="horizontal"
                className="-mx-3 my-3 h-px bg-border"
                role="separator"
                tabIndex={-1}
              />
              <div className="flex justify-between gap-2">
                <Button className="h-7 px-2" size="sm" variant="outline">
                  Reset
                </Button>
                <Button className="h-7 px-2" size="sm">
                  Show results
                </Button>
              </div>
            </form>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
