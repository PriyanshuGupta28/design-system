import { type ElementType } from "react";

import { cn } from "@/lib/utils";

import type {
  CardContentProps,
  CardDescriptionProps,
  CardFooterProps,
  CardHeaderProps,
  CardProps,
  CardTitleProps,
} from "./card.types";
import {
  cardContentVariants,
  cardDescriptionVariants,
  cardFaceVariants,
  cardFooterVariants,
  cardHeaderVariants,
  cardTitleVariants,
  cardVariants,
} from "./card.variants";

/**
 * A surface that groups related content. Plain markup, so it is a Server
 * Component. Compose `CardHeader`, `CardTitle`, `CardDescription`,
 * `CardContent` and `CardFooter` inside it. Not interactive by itself: put
 * buttons or links inside, or wrap the whole card in a link.
 *
 * @example
 * <Card as="section" aria-labelledby="plan">
 *   <CardHeader>
 *     <CardTitle id="plan">Team plan</CardTitle>
 *     <CardDescription>Up to 10 seats.</CardDescription>
 *   </CardHeader>
 *   <CardFooter><Button>Upgrade</Button></CardFooter>
 * </Card>
 */
export function Card({
  as: Tag = "div",
  variant,
  size,
  className,
  children,
  ...props
}: CardProps) {
  const Element = Tag as ElementType;
  const resolved = variant ?? "default";

  return (
    <Element
      data-slot="card"
      data-variant={resolved}
      className={cn(cardVariants({ variant, size }), className)}
      {...props}
    >
      <div data-slot="card-face" className={cardFaceVariants({ variant })}>
        {children}
      </div>
    </Element>
  );
}

/** Title and description, stacked. */
export function CardHeader({ className, ...props }: CardHeaderProps) {
  return (
    <div
      data-slot="card-header"
      className={cn(cardHeaderVariants(), className)}
      {...props}
    />
  );
}

/** The card's heading. Choose the level with `as`. */
export function CardTitle({ as: Tag = "h3", className, ...props }: CardTitleProps) {
  const Element = Tag as ElementType;
  return (
    <Element
      data-slot="card-title"
      className={cn(cardTitleVariants(), className)}
      {...props}
    />
  );
}

/** Supporting text under the title. */
export function CardDescription({ className, ...props }: CardDescriptionProps) {
  return (
    <p
      data-slot="card-description"
      className={cn(cardDescriptionVariants(), className)}
      {...props}
    />
  );
}

/** The main body. */
export function CardContent({ className, ...props }: CardContentProps) {
  return (
    <div
      data-slot="card-content"
      className={cn(cardContentVariants(), className)}
      {...props}
    />
  );
}

/** Actions, in a row that wraps. Push them right with `className="justify-end"`. */
export function CardFooter({ className, ...props }: CardFooterProps) {
  return (
    <div
      data-slot="card-footer"
      className={cn(cardFooterVariants(), className)}
      {...props}
    />
  );
}
