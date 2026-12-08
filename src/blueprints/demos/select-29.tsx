import { useId } from "react";
import { Label } from "@/blueprints/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/blueprints/ui/select";

export default function Select29() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Dropdown sized to content</Label>
      <Select defaultValue="1">
        {/* Adjust the min-width to fit the longest option */}
        <SelectTrigger className="w-auto min-w-48 max-w-full" id={id}>
          <SelectValue placeholder="Pick a tree" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="1">Birch</SelectItem>
          <SelectItem value="2">Cedar</SelectItem>
          <SelectItem value="3">Maple</SelectItem>
          <SelectItem value="4">Willow</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
