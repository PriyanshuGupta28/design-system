import { useId } from "react";
import { Label } from "@/blueprints/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/blueprints/ui/select";

export default function Select41() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Dropdown with captions and right check</Label>
      <Select defaultValue="2">
        <SelectTrigger className="**:data-desc:hidden" id={id}>
          <SelectValue placeholder="Pick a tier" />
        </SelectTrigger>
        <SelectContent className="[&_*[role=option]>span]:start-auto [&_*[role=option]>span]:end-2 [&_*[role=option]]:ps-2 [&_*[role=option]]:pe-8">
          <SelectItem value="1">
            Starter tier
            <span
              className="mt-1 block text-muted-foreground text-xs"
              data-desc
            >
              Fits solo makers
            </span>
          </SelectItem>
          <SelectItem value="2">
            Studio tier
            <span
              className="mt-1 block text-muted-foreground text-xs"
              data-desc
            >
              For working teams
            </span>
          </SelectItem>
          <SelectItem value="3">
            Campus tier
            <span
              className="mt-1 block text-muted-foreground text-xs"
              data-desc
            >
              Made for big groups
            </span>
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
