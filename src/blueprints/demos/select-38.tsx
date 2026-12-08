import { useId } from "react";
import { Label } from "@/blueprints/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/blueprints/ui/select";

export default function Select38() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Dropdown with leading caption</Label>
      <Select defaultValue="1">
        <SelectTrigger id={id}>
          <span>
            Format: <SelectValue placeholder="Pick a format" />
          </span>
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="1">Markdown</SelectItem>
          <SelectItem value="2">Plain text</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
