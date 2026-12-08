import { ClockIcon } from "lucide-react";
import { useId } from "react";
import { Label } from "@/blueprints/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/blueprints/ui/select";

export default function Select22() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Dropdown with leading clock</Label>
      <Select defaultValue="1">
        <SelectTrigger className="relative ps-9" id={id}>
          <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 text-muted-foreground/80 group-has-[select[disabled]]:opacity-50">
            <ClockIcon aria-hidden="true" size={16} />
          </div>
          <SelectValue placeholder="Pick a shift" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="1">06:00 to 14:00</SelectItem>
          <SelectItem value="2">08:00 to 16:00</SelectItem>
          <SelectItem value="3">10:00 to 18:00</SelectItem>
          <SelectItem value="4">12:00 to 20:00</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
