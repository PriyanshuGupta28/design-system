import { Label } from "@/blueprints/ui/label";
import { Slider } from "@/blueprints/ui/slider";

export default function Slider09() {
  return (
    <div className="*:not-first:mt-4">
      <Label>Slider with scale markers</Label>
      <div>
        <Slider
          aria-label="Slider with scale markers"
          defaultValue={[15]}
          max={35}
          min={5}
        />
        <span
          aria-hidden="true"
          className="mt-4 flex w-full items-center justify-between gap-1 font-medium text-muted-foreground text-xs"
        >
          <span>5 MB</span>
          <span>20 MB</span>
          <span>35 MB</span>
        </span>
      </div>
    </div>
  );
}
