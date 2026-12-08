import { useId } from "react";
import { Label } from "@/blueprints/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/blueprints/ui/select";

export default function Select23() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Dropdown with hint text</Label>
      <Select defaultValue="3">
        <SelectTrigger id={id}>
          <SelectValue placeholder="Pick a tree" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="1">Birch</SelectItem>
          <SelectItem value="2">Cedar</SelectItem>
          <SelectItem value="3">Maple</SelectItem>
          <SelectItem value="4">Willow</SelectItem>
        </SelectContent>
      </Select>
      <p
        aria-live="polite"
        className="mt-2 text-muted-foreground text-xs"
        role="region"
      >
        Which tree would you plant first?
      </p>
    </div>
  );
}
