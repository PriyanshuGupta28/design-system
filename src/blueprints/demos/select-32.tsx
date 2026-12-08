import { useId } from "react";
import { Label } from "@/blueprints/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/blueprints/ui/select";

export default function Select32() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Dropdown with unavailable choices</Label>
      <Select defaultValue="2">
        <SelectTrigger id={id}>
          <SelectValue placeholder="Pick a tree" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem disabled value="1">
            Birch
          </SelectItem>
          <SelectItem value="2">Cedar</SelectItem>
          <SelectItem disabled value="3">
            Maple
          </SelectItem>
          <SelectItem value="4">Willow</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
