import { Label } from "@/blueprints/ui/label";
import { Slider } from "@/blueprints/ui/slider";

export default function Slider14() {
  return (
    <div className="*:not-first:mt-4">
      <Label>Two-handle slider</Label>
      <Slider
        aria-label="Two-handle slider"
        defaultValue={[25, 75]}
        step={10}
      />
    </div>
  );
}
