import { controlBase } from "@/lib/recipes";
import { createVariants } from "@/lib/utils";

export const textareaVariants = createVariants({
  base: [controlBase, "min-h-20 resize-y px-3 py-2 text-sm"].join(" "),
  variants: {},
});
