import { useId } from "react";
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

export default function Select43() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Choices with avatars</Label>
      <Select defaultValue="1">
        <SelectTrigger
          className="ps-2 [&>span]:flex [&>span]:items-center [&>span]:gap-2 [&>span_img]:shrink-0"
          id={id}
        >
          <SelectValue placeholder="Pick a teammate" />
        </SelectTrigger>
        <SelectContent className="[&_*[role=option]>span]:start-auto [&_*[role=option]>span]:end-2 [&_*[role=option]>span]:flex [&_*[role=option]>span]:items-center [&_*[role=option]>span]:gap-2 [&_*[role=option]]:ps-2 [&_*[role=option]]:pe-8">
          <SelectGroup>
            <SelectLabel className="ps-2">Act as teammate</SelectLabel>
            <SelectItem value="1">
              <img
                alt="Maren Holt"
                className="size-5 rounded"
                height={20}
                src="/media/avatar-20-01.svg"
                width={20}
              />
              <span className="truncate">Maren Holt</span>
            </SelectItem>
            <SelectItem value="2">
              <img
                alt="Tobias Reyes"
                className="size-5 rounded"
                height={20}
                src="/media/avatar-20-02.svg"
                width={20}
              />
              <span className="truncate">Tobias Reyes</span>
            </SelectItem>
            <SelectItem value="3">
              <img
                alt="Ines Calder"
                className="size-5 rounded"
                height={20}
                src="/media/avatar-20-03.svg"
                width={20}
              />
              <span className="truncate">Ines Calder</span>
            </SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
