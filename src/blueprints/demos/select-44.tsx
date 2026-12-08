import { useId } from "react";
import { cn } from "@/lib/utils";
import { Label } from "@/blueprints/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/blueprints/ui/select";

const Square = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => (
  <span
    aria-hidden="true"
    className={cn(
      "flex size-5 items-center justify-center rounded bg-muted font-medium text-muted-foreground text-xs",
      className,
    )}
    data-square
  >
    {children}
  </span>
);

export default function Select44() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Choices with initial badges</Label>
      <Select defaultValue="1">
        <SelectTrigger
          className="ps-2 [&>span]:flex [&>span]:items-center [&>span]:gap-2 [&>span_[data-square]]:shrink-0"
          id={id}
        >
          <SelectValue placeholder="Pick a teammate" />
        </SelectTrigger>
        <SelectContent className="[&_*[role=option]>span]:start-auto [&_*[role=option]>span]:end-2 [&_*[role=option]>span]:flex [&_*[role=option]>span]:items-center [&_*[role=option]>span]:gap-2 [&_*[role=option]]:ps-2 [&_*[role=option]]:pe-8">
          <SelectGroup>
            <SelectLabel className="ps-2">Act as teammate</SelectLabel>
            <SelectItem value="1">
              <Square className="bg-indigo-400/20 text-indigo-500">M</Square>
              <span className="truncate">Maren Holt</span>
            </SelectItem>
            <SelectItem value="2">
              <Square className="bg-purple-400/20 text-purple-500">T</Square>
              <span className="truncate">Tobias Reyes</span>
            </SelectItem>
            <SelectItem value="3">
              <Square className="bg-rose-400/20 text-rose-500">I</Square>
              <span className="truncate">Ines Calder</span>
            </SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
