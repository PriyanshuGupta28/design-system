import { Label } from "@/blueprints/ui/label";
import { Slider } from "@/blueprints/ui/slider";

export default function Slider13() {
  return (
    <div className="*:not-first:mt-4">
      <Label>Slider with captions and hint</Label>
      <div>
        <span
          aria-hidden="true"
          className="mb-3 flex w-full items-center justify-between gap-2 font-medium text-muted-foreground text-xs"
        >
          <span>Gentle</span>
          <span>Strong</span>
        </span>
        <Slider
          aria-label="Slider with captions and hint"
          defaultValue={[50]}
          showTooltip={true}
          step={10}
        />
      </div>
    </div>
  );
}
