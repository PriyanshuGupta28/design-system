import { useId } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/blueprints/ui/select";

export default function Select34() {
  const id = useId();
  return (
    <div className="relative rounded-md border border-input bg-background shadow-xs outline-none transition-[color,box-shadow] focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50 has-disabled:pointer-events-none has-disabled:cursor-not-allowed has-aria-invalid:border-destructive has-disabled:opacity-50 has-aria-invalid:ring-destructive/20 has-[input:is(:disabled)]:*:pointer-events-none dark:has-aria-invalid:ring-destructive/40">
      <label
        className="block px-3 pt-2 font-medium text-foreground text-xs"
        htmlFor={id}
      >
        Label tucked inside
      </label>
      <Select>
        <SelectTrigger
          className="border-none bg-transparent shadow-none focus:ring-0 focus:ring-offset-0"
          id={id}
        >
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
