import { Label } from "@/blueprints/ui/label";
import { Slider } from "@/blueprints/ui/slider";

export default function Slider08() {
  return (
    <div className="*:not-first:mt-4">
      <Label>Slider, small handle</Label>
      <Slider
        aria-label="Slider, small handle"
        className="**:data-[slot=slider-thumb]:h-6 **:data-[slot=slider-thumb]:w-2.5 **:data-[slot=slider-thumb]:border-[3px] **:data-[slot=slider-thumb]:shadow-none **:data-[slot=slider-thumb]:after:hidden"
        defaultValue={[25]}
      />
    </div>
  );
}
