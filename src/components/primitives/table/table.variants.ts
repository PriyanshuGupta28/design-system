import { createVariants } from "@/lib/utils";

/** Scroll wrapper so wide tables never break the page layout. */
export const tableContainerVariants = createVariants({
  base: "relative w-full overflow-x-auto",
  variants: {},
});

export const tableVariants = createVariants({
  base: "w-full caption-bottom border-collapse text-sm",
  variants: {},
});

export const tableHeaderVariants = createVariants({
  base: "[&_tr]:border-b",
  variants: {},
});

export const tableBodyVariants = createVariants({
  base: "[&_tr:last-child]:border-0",
  variants: {},
});

export const tableFooterVariants = createVariants({
  base: "border-t bg-muted/50 font-medium [&>tr]:last:border-b-0",
  variants: {},
});

export const tableRowVariants = createVariants({
  base: [
    "border-b transition-colors duration-fast ease-standard",
    "hover:bg-muted/50 data-[state=selected]:bg-muted",
  ].join(" "),
  variants: {},
});

export const tableHeadVariants = createVariants({
  base: "h-10 px-3 text-left align-middle font-medium whitespace-nowrap text-muted-foreground",
  variants: {},
});

export const tableCellVariants = createVariants({
  base: "px-3 py-2.5 align-middle whitespace-nowrap",
  variants: {},
});

export const tableCaptionVariants = createVariants({
  base: "mt-3 text-sm text-muted-foreground",
  variants: {},
});
