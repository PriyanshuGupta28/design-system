import { Label } from "@/blueprints/ui/label";
import { Slider } from "@/blueprints/ui/slider";

export default function Slider27() {
  return (
    <div className="*:not-first:mt-4">
      <Label>Upright two-handle slider with hint</Label>
      <div className="flex h-40 justify-center">
        <Slider
          aria-label="Upright slider"
          defaultValue={[2, 7]}
          max={10}
          orientation="vertical"
          showTooltip
        />
      </div>
    </div>
  );
}
