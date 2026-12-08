import { cloneElement } from "react";

import { ChevronRightIcon } from "@/icons";
import { cn } from "@/lib/utils";

import type {
  BreadcrumbEllipsisProps,
  BreadcrumbItemProps,
  BreadcrumbLinkProps,
  BreadcrumbListProps,
  BreadcrumbPageProps,
  BreadcrumbProps,
  BreadcrumbSeparatorProps,
} from "./breadcrumb.types";
import {
  breadcrumbEllipsisVariants,
  breadcrumbItemVariants,
  breadcrumbLinkVariants,
  breadcrumbListVariants,
  breadcrumbPageVariants,
  breadcrumbSeparatorVariants,
} from "./breadcrumb.variants";

/**
 * Where the user is in a hierarchy. A `<nav aria-label="Breadcrumb">` around
 * an ordered list, so screen readers announce it as a path. Plain markup
 * (Server Component). The last item should be a `BreadcrumbPage`.
 *
 * @example
 * <Breadcrumb>
 *   <BreadcrumbList>
 *     <BreadcrumbItem><BreadcrumbLink href="/">Home</BreadcrumbLink></BreadcrumbItem>
 *     <BreadcrumbSeparator />
 *     <BreadcrumbItem><BreadcrumbPage>Settings</BreadcrumbPage></BreadcrumbItem>
 *   </BreadcrumbList>
 * </Breadcrumb>
 */
export function Breadcrumb(props: BreadcrumbProps) {
  return <nav data-slot="breadcrumb" aria-label="Breadcrumb" {...props} />;
}

export function BreadcrumbList({ className, ...props }: BreadcrumbListProps) {
  return <ol data-slot="breadcrumb-list" className={cn(breadcrumbListVariants(), className)} {...props} />;
}

export function BreadcrumbItem({ className, ...props }: BreadcrumbItemProps) {
  return <li data-slot="breadcrumb-item" className={cn(breadcrumbItemVariants(), className)} {...props} />;
}

/** A link to an ancestor. Pass `render={<Link href="…" />}` for client-side navigation. */
export function BreadcrumbLink({ render, className, children, ...props }: BreadcrumbLinkProps) {
  const merged = {
    "data-slot": "breadcrumb-link",
    className: cn(breadcrumbLinkVariants(), className),
    ...props,
  };
  return render ? cloneElement(render, merged, children) : <a {...merged}>{children}</a>;
}

/** The current page: not a link, marked `aria-current="page"`. */
export function BreadcrumbPage({ className, ...props }: BreadcrumbPageProps) {
  return (
    <span
      data-slot="breadcrumb-page"
      aria-current="page"
      className={cn(breadcrumbPageVariants(), className)}
      {...props}
    />
  );
}

/** Decorative divider between items (hidden from assistive technology). */
export function BreadcrumbSeparator({ children, className, ...props }: BreadcrumbSeparatorProps) {
  return (
    <li
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      className={cn(breadcrumbSeparatorVariants(), className)}
      {...props}
    >
      {children ?? <ChevronRightIcon />}
    </li>
  );
}

/** Stands in for collapsed items. Give it a label with a visually hidden "More". */
export function BreadcrumbEllipsis({ className, ...props }: BreadcrumbEllipsisProps) {
  return (
    <span
      data-slot="breadcrumb-ellipsis"
      role="presentation"
      aria-hidden="true"
      className={cn(breadcrumbEllipsisVariants(), className)}
      {...props}
    >
      …
    </span>
  );
}
