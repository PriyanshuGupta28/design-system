"use client";

import { useState } from "react";
import { Button } from "@/blueprints/ui/button";
import { Label } from "@/blueprints/ui/label";
import { Slider } from "@/blueprints/ui/slider";

export default function Slider24() {
  const min_price = 5;
  const max_price = 1240;
  const [value, setValue] = useState([min_price, max_price]);

  const formatPrice = (price: number) => {
    return price === max_price
      ? `$${price.toLocaleString()}+`
      : `$${price.toLocaleString()}`;
  };

  return (
    <div className="*:not-first:mt-3">
      <Label className="tabular-nums">
        Between {formatPrice(value[0])} and {formatPrice(value[1])}
      </Label>
      <div className="flex items-center gap-4">
        <Slider
          aria-label="Budget slider"
          className="grow"
          max={max_price}
          min={min_price}
          onValueChange={setValue}
          value={value}
        />
        <Button variant="outline">Apply</Button>
      </div>
    </div>
  );
}
