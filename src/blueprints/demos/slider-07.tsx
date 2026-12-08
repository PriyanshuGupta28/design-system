import { Label } from "@/blueprints/ui/label";
import { Slider } from "@/blueprints/ui/slider";

export default function Slider07() {
  return (
    <div className="*:not-first:mt-4">
      <Label>Slider, filled handle</Label>
      <Slider
        aria-label="Slider, filled handle"
        className="[&>:first-child>span]:opacity-70 [&>:last-child>span]:bg-primary"
        defaultValue={[25]}
      />
    </div>
  );
}
