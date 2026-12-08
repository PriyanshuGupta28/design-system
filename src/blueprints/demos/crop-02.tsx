"use client";

import { useState } from "react";
import {
  Cropper,
  CropperCropArea,
  CropperDescription,
  CropperImage,
} from "@/blueprints/ui/cropper";
import { Button, ToggleGroup, ToggleGroupItem } from "@/components";

const IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800"><rect width="800" height="800" fill="#c9ced6"/><circle cx="400" cy="320" r="150" fill="#6b7480"/><path d="M120 800 C140 560 260 500 400 500 C540 500 660 560 680 800Z" fill="#4a525c"/></svg>`,
  );

const ratios = [
  { label: "Square", value: "1", ratio: 1 },
  { label: "Wide", value: "1.7778", ratio: 16 / 9 },
  { label: "Tall", value: "0.75", ratio: 3 / 4 },
];

export default function Crop02() {
  const [selected, setSelected] = useState<string[]>(["1"]);
  const [zoom, setZoom] = useState(1);
  const ratio =
    ratios.find((item) => item.value === selected[0])?.ratio ?? 1;

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <ToggleGroup
          aria-label="Frame shape"
          value={selected}
          onValueChange={(next) => next.length && setSelected(next)}
        >
          {ratios.map((item) => (
            <ToggleGroupItem key={item.value} value={item.value} size="sm">
              {item.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <Button variant="ghost" size="sm" onClick={() => setZoom(1)}>
          Reset zoom
        </Button>
      </div>
      <div className="overflow-hidden rounded-lg border border-border">
        <Cropper
          key={ratio}
          className="h-72"
          image={IMAGE}
          aspectRatio={ratio}
          zoom={zoom}
          onZoomChange={setZoom}
        >
          <CropperDescription />
          <CropperImage />
          <CropperCropArea />
        </Cropper>
      </div>
    </div>
  );
}
