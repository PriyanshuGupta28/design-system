import { Label } from "@/blueprints/ui/label";
import { Slider } from "@/blueprints/ui/slider";

export default function Slider07() {
  return (
    <div className="*:not-first:mt-4">
      <Label>Slider, filled handle</Label>
      <Slider
        aria-label="Slider, filled handle"
        className="**:data-[slot=slider-indicator]:opacity-70"
        defaultValue={[25]}
      />
    </div>
  );
}
