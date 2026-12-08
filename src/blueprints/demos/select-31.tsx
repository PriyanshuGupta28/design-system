import { useId } from "react";
import { Label } from "@/blueprints/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/blueprints/ui/select";

export default function Select31() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Dropdown with divider between groups</Label>
      <Select defaultValue="1">
        <SelectTrigger id={id}>
          <SelectValue placeholder="Pick a tree" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Coastal</SelectLabel>
            <SelectItem value="1">Birch</SelectItem>
            <SelectItem value="2">Alder</SelectItem>
            <SelectItem value="3">Hazel</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>Inland</SelectLabel>
            <SelectItem value="4">Rowan</SelectItem>
            <SelectItem value="5">Elm</SelectItem>
            <SelectItem value="6">Ash</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
