import { Label } from "@/blueprints/ui/label";
import { Slider } from "@/blueprints/ui/slider";

export default function Slider04() {
  return (
    <div className="*:not-first:mt-4">
      <Label>Basic slider</Label>
      <Slider aria-label="Basic slider" defaultValue={[25]} />
    </div>
  );
}
