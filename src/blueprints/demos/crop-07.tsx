import {
  Cropper,
  CropperCropArea,
  CropperDescription,
  CropperImage,
} from "@/blueprints/ui/cropper";

export default function Crop07() {
  return (
    <div className="flex flex-col items-center gap-2">
      <Cropper
        className="h-80"
        image="/media/landscape.svg"
      >
        <CropperDescription />
        <CropperImage />
        <CropperCropArea className="border-blue-500" />
      </Cropper>

      <p
        aria-live="polite"
        className="mt-2 text-muted-foreground text-xs"
        role="region"
      >
        Cropper with a recoloured frame ∙{" "}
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
