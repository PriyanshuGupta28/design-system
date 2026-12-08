import { ClockIcon } from "lucide-react";
import { useId } from "react";
import { Label } from "@/blueprints/ui/label";
import { SelectNative } from "@/blueprints/ui/select-native";

export default function Select08() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Native dropdown, leading clock</Label>
      <div className="group relative">
        <SelectNative className="ps-9" id={id}>
          <option value="1">06:00 to 14:00</option>
          <option value="2">08:00 to 16:00</option>
          <option value="3">10:00 to 18:00</option>
          <option value="4">12:00 to 20:00</option>
        </SelectNative>
        <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 text-muted-foreground/80 group-has-[select[disabled]]:opacity-50">
          <ClockIcon aria-hidden="true" size={16} />
        </div>
      </div>
    </div>
  );
}
