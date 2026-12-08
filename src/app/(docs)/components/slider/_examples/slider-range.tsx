"use client";

import { Field, FieldDescription, Slider, SliderLabel, SliderValue } from "@/components";

export function SliderRangeExample() {
  return (
    <Field className="w-full max-w-sm">
      <Slider
        defaultValue={[20, 80]}
        max={200}
        step={5}
        minStepsBetweenValues={2}
        format={{ style: "currency", currency: "EUR", maximumFractionDigits: 0 }}
        getAriaLabel={(index) => (index === 0 ? "Minimum price" : "Maximum price")}
      >
        <div className="flex items-center justify-between">
          <SliderLabel>Price</SliderLabel>
          <SliderValue>{(formatted) => formatted.join(" – ")}</SliderValue>
        </div>
      </Slider>
      <FieldDescription>Thumbs stay at least 10 apart.</FieldDescription>
    </Field>
  );
}
