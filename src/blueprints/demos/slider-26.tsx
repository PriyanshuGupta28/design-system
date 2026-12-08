"use client";

import { useSliderWithInput } from "@/blueprints/hooks/use-slider-with-input";
import { Input } from "@/blueprints/ui/input";
import { Label } from "@/blueprints/ui/label";
import { Slider } from "@/blueprints/ui/slider";

export default function Slider26() {
  const minValue = 0;
  const maxValue = 100;
  const initialValue = [25];

  const {
    sliderValue,
    inputValues,
    validateAndUpdateValue,
    handleInputChange,
    handleSliderChange,
  } = useSliderWithInput({ initialValue, maxValue, minValue });

  return (
    <div className="*:not-first:mt-4">
      <Label>Upright slider with number field</Label>
      <div className="flex h-40 flex-col items-center justify-center gap-4">
        <Slider
          aria-label="Slider with number field"
          className="data-[orientation=vertical]:min-h-0"
          max={maxValue}
          min={minValue}
          onValueChange={handleSliderChange}
          orientation="vertical"
          value={sliderValue}
        />
        <Input
          aria-label="Type a value"
          className="h-8 w-12 px-2 py-1"
          inputMode="decimal"
          onBlur={() => validateAndUpdateValue(inputValues[0], 0)}
          onChange={(e) => handleInputChange(e, 0)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              validateAndUpdateValue(inputValues[0], 0);
            }
          }}
          type="text"
          value={inputValues[0]}
        />
      </div>
    </div>
  );
}
