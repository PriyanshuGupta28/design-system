import { Label } from "@/blueprints/ui/label";
import { Slider } from "@/blueprints/ui/slider";

export default function Slider08() {
  return (
    <div className="*:not-first:mt-4">
      <Label>Slider, small handle</Label>
      <Slider
        aria-label="Slider, small handle"
        className="**:data-[slot=slider-thumb]:shadow-none [&>:last-child>span]:h-6 [&>:last-child>span]:w-2.5 [&>:last-child>span]:border-[3px] [&>:last-child>span]:border-background [&>:last-child>span]:bg-primary [&>:last-child>span]:ring-offset-0"
        defaultValue={[25]}
      />
    </div>
  );
}
