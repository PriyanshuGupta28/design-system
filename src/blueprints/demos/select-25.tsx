import { useId } from "react";
import { Label } from "@/blueprints/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/blueprints/ui/select";

export default function Select25() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Dropdown in error state</Label>
      <Select defaultValue="1">
        <SelectTrigger aria-invalid id={id}>
          <SelectValue />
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
        className="mt-2 text-destructive text-xs"
        role="alert"
      >
        That choice is not available.
      </p>
    </div>
  );
}
