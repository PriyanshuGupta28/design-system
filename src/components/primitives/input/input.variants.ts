import { controlBase, controlSizes } from "@/lib/recipes";
import { createVariants } from "@/lib/utils";

export const inputVariants = createVariants({
  base: [
    controlBase,
    "file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
  ].join(" "),
  variants: {
    size: controlSizes,
  },
  defaultVariants: { size: "md" },
});
