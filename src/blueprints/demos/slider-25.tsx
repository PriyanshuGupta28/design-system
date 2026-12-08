import { Label } from "@/blueprints/ui/label";
import { Slider } from "@/blueprints/ui/slider";

export default function Slider25() {
  return (
    <div className="*:not-first:mt-4">
      <Label>Upright slider</Label>
      <div className="flex h-40 justify-center">
        <Slider
          aria-label="Upright slider"
          defaultValue={[5]}
          max={10}
          orientation="vertical"
        />
      </div>
    </div>
  );
}
