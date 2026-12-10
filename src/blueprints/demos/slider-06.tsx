import { Label } from "@/blueprints/ui/label";
import { Slider } from "@/blueprints/ui/slider";

export default function Slider06() {
  return (
    <div className="*:not-first:mt-4">
      <Label>Slider, square handle</Label>
      <Slider
        aria-label="Slider, square handle"
        className="**:data-[slot=slider-thumb]:rounded-md"
        defaultValue={[25]}
        max={100}
        step={10}
      />
    </div>
  );
}
