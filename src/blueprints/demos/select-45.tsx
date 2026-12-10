import { useId } from "react";
import { Label } from "@/blueprints/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/blueprints/ui/select";

export default function Select45() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Choices with portraits</Label>
      <Select defaultValue="1">
        <SelectTrigger
          className="h-auto py-2 ps-2 text-left [&>span]:flex [&>span]:items-center [&>span]:gap-2 [&>span_img]:shrink-0"
          id={id}
        >
          <SelectValue placeholder="Pick a teammate" />
        </SelectTrigger>
        <SelectContent className="[&_*[role=option]>span]:start-auto [&_*[role=option]>span]:end-2 [&_*[role=option]]:ps-2 [&_*[role=option]]:pe-8">
          <SelectItem value="1">
            <span className="flex items-center gap-2">
              <img
                alt="Maren Holt"
                className="rounded-full"
                height={40}
                src="/media/avatar-40-01.svg"
                width={40}
              />
              <span>
                <span className="block font-medium">Maren Holt</span>
                <span className="mt-0.5 block text-muted-foreground text-xs">
                  @maren.holt
                </span>
              </span>
            </span>
          </SelectItem>
          <SelectItem value="2">
            <span className="flex items-center gap-2">
              <img
                alt="Tobias Reyes"
                className="rounded-full"
                height={40}
                src="/media/avatar-40-02.svg"
                width={40}
              />
              <span>
                <span className="block font-medium">Tobias Reyes</span>
                <span className="mt-0.5 block text-muted-foreground text-xs">
                  @treyes
                </span>
              </span>
            </span>
          </SelectItem>
          <SelectItem value="3">
            <span className="flex items-center gap-2">
              <img
                alt="Ines Calder"
                className="rounded-full"
                height={40}
                src="/media/avatar-40-03.svg"
                width={40}
              />
              <span>
                <span className="block font-medium">Ines Calder</span>
                <span className="mt-0.5 block text-muted-foreground text-xs">
                  @ines.calder
                </span>
              </span>
            </span>
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
