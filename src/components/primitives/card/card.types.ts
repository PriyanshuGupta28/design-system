import type { ComponentPropsWithoutRef } from "react";

import type { VariantProps } from "@/lib/utils";

import type { cardVariants } from "./card.variants";

export type CardVariantProps = VariantProps<typeof cardVariants>;

/** Elements a card can be, so it can be a landmark or a list item. */
export type CardElement = "div" | "section" | "article" | "aside" | "li";

export interface CardProps
  extends ComponentPropsWithoutRef<"div">,
    CardVariantProps {
  /** The HTML element to render. Default `div`. Use `section` + `aria-labelledby` for a landmark. */
  as?: CardElement;
}

export type CardHeaderProps = ComponentPropsWithoutRef<"div">;
export type CardContentProps = ComponentPropsWithoutRef<"div">;
export type CardFooterProps = ComponentPropsWithoutRef<"div">;
export type CardDescriptionProps = ComponentPropsWithoutRef<"p">;

export interface CardTitleProps extends ComponentPropsWithoutRef<"h3"> {
  /** Heading level to fit the page outline. Default `h3`. `div` for a non-heading title. */
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "div";
}
