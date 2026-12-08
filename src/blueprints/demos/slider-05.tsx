import { Label } from "@/blueprints/ui/label";
import { Slider } from "@/blueprints/ui/slider";

export default function Slider05() {
  return (
    <div className="*:not-first:mt-4">
      <Label>Locked slider</Label>
      <Slider aria-label="Locked slider" defaultValue={[25]} disabled />
    </div>
  );
}
