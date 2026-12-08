"use client";

import { useState } from "react";

import { Button, Field, FieldDescription, Slider, SliderLabel, SliderValue } from "@/components";

export function SliderControlledExample() {
  const [volume, setVolume] = useState(40);

  return (
    <Field className="w-full max-w-sm">
      <Slider value={volume} onValueChange={setVolume}>
        <div className="flex items-center justify-between">
          <SliderLabel>Volume</SliderLabel>
          <SliderValue />
        </div>
      </Slider>
      <FieldDescription>Current value: {volume}</FieldDescription>
      <Button variant="outline" size="sm" className="self-start" onClick={() => setVolume(40)}>
        Reset
      </Button>
    </Field>
  );
}
