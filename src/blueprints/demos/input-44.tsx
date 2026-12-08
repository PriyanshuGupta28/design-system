import { useId } from "react";
import { Input } from "@/blueprints/ui/input";
import { Label } from "@/blueprints/ui/label";

export default function Input44() {
  const id = useId();
  return (
    <div className="*:not-first:mt-2">
      <Label className="flex-1">Between</Label>
      <div className="flex">
        <Input
          aria-label="Lowest amount"
          className="flex-1 rounded-e-none [-moz-appearance:_textfield] focus:z-10 [&::-webkit-inner-spin-button]:m-0 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:m-0 [&::-webkit-outer-spin-button]:appearance-none"
          id={`${id}-1`}
          placeholder="Start"
          type="number"
        />
        <Input
          aria-label="Highest amount"
          className="-ms-px flex-1 rounded-s-none [-moz-appearance:_textfield] focus:z-10 [&::-webkit-inner-spin-button]:m-0 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:m-0 [&::-webkit-outer-spin-button]:appearance-none"
          id={`${id}-2`}
          placeholder="End"
          type="number"
        />
      </div>
    </div>
  );
}
