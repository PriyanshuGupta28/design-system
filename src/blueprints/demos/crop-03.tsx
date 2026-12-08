"use client";

import { useState } from "react";
import {
  Cropper,
  CropperCropArea,
  CropperDescription,
  CropperImage,
} from "@/blueprints/ui/cropper";
import { Badge, Button, Card, CardContent, CardFooter } from "@/components";

const IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800"><rect width="800" height="800" fill="#dfe2e7"/><rect x="140" y="160" width="520" height="480" rx="40" fill="#9aa2ae"/><circle cx="400" cy="400" r="120" fill="#f3f4f6"/></svg>`,
  );

export default function Crop03() {
  const [saved, setSaved] = useState(false);

  return (
    <Card className="w-full max-w-xs" size="sm">
      <CardContent className="flex flex-col items-center gap-3">
        <div className="size-52 overflow-hidden rounded-full border border-border">
          <Cropper
            className="size-full"
            image={IMAGE}
            aspectRatio={1}
            onCropChange={() => setSaved(false)}
          >
            <CropperDescription />
            <CropperImage />
            <CropperCropArea className="rounded-full" />
          </Cropper>
        </div>
        <p className="text-center text-xs text-muted-foreground">
          Move and zoom until your face sits in the circle.
        </p>
      </CardContent>
      <CardFooter className="justify-between">
        {saved ? (
          <Badge variant="success">Saved</Badge>
        ) : (
          <Badge variant="outline">Unsaved</Badge>
        )}
        <Button size="sm" onClick={() => setSaved(true)}>
          Use this crop
        </Button>
      </CardFooter>
    </Card>
  );
}
