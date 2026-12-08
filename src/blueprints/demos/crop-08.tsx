import {
  Cropper,
  CropperCropArea,
  CropperDescription,
  CropperImage,
} from "@/blueprints/ui/cropper";

export default function Crop08() {
  return (
    <div className="flex flex-col items-center gap-2">
      <Cropper
        className="h-80 bg-black"
        image="/media/landscape.svg"
      >
        <CropperDescription />
        <CropperImage />
        <CropperCropArea className="shadow-[0_0_0_9999px_rgba(255,255,255,0.5)]" />
      </Cropper>

      <p
        aria-live="polite"
        className="mt-2 text-muted-foreground text-xs"
        role="region"
      >
        Cropper with a tinted mask ∙{" "}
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
