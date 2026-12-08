import {
  Cropper,
  CropperCropArea,
  CropperDescription,
  CropperImage,
} from "@/blueprints/ui/cropper";

export default function Crop06() {
  return (
    <div className="flex flex-col items-center gap-2">
      <Cropper
        aspectRatio={16 / 9}
        className="h-80"
        image="/media/landscape.svg"
      >
        <CropperDescription />
        <CropperImage />
        <CropperCropArea />
      </Cropper>

      <p
        aria-live="polite"
        className="mt-2 text-muted-foreground text-xs"
        role="region"
      >
        Cropper locked to a 16:9 frame ∙{" "}
        <a
          className="underline hover:text-foreground"
          href="https://github.com/origin-space/image-cropper"
          rel="noreferrer"
          target="_blank"
        >
          Reference
        </a>
      </p>
    </div>
  );
}
