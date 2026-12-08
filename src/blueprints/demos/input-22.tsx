import { useId } from "react";
import { Input } from "@/blueprints/ui/input";

export default function Input22() {
  const id = useId();
  return (
    <div className="group relative">
      <label
        className="absolute start-1 top-0 z-10 block -translate-y-1/2 bg-background px-2 font-medium text-foreground text-xs group-has-disabled:opacity-50"
        htmlFor={id}
      >
        Field with floating title
      </label>
      <Input className="h-10" id={id} placeholder="Your address" type="email" />
    </div>
  );
}
