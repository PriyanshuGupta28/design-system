"use client";

import { useState } from "react";
import {
  Cropper,
  CropperCropArea,
  CropperDescription,
  CropperImage,
} from "@/blueprints/ui/cropper";
import { Badge, Card, CardContent, CardHeader, CardTitle } from "@/components";

const IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9dde3"/><stop offset="1" stop-color="#8d96a3"/></linearGradient></defs><rect width="800" height="600" fill="url(#g)"/><circle cx="560" cy="170" r="70" fill="#f4f5f7"/><path d="M0 460 L180 280 L320 400 L480 240 L800 470 L800 600 L0 600Z" fill="#5d6673"/><path d="M0 520 L220 400 L400 500 L620 380 L800 500 L800 600 L0 600Z" fill="#3b424c"/></svg>`,
  );

type Area = { x: number; y: number; width: number; height: number };

export default function Crop01() {
  const [area, setArea] = useState<Area | null>(null);

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Banner framing
          <Badge variant="secondary">3:1</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <div className="overflow-hidden rounded-lg border border-border">
          <Cropper
            className="h-48"
            image={IMAGE}
            aspectRatio={3}
            onCropChange={setArea}
          >
            <CropperDescription />
            <CropperImage />
            <CropperCropArea />
          </Cropper>
        </div>
        <p
          aria-live="polite"
          className="text-xs text-muted-foreground"
          role="status"
        >
          {area
            ? `Selected ${Math.round(area.width)} by ${Math.round(area.height)} px`
            : "Drag the picture to choose the visible strip."}
        </p>
      </CardContent>
    </Card>
  );
}
