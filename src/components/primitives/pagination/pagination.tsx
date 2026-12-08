import { ChevronLeftIcon, ChevronRightIcon } from "@/icons";
import { cn } from "@/lib/utils";

import type {
  PaginationContentProps,
  PaginationEllipsisProps,
  PaginationItemProps,
  PaginationLinkProps,
  PaginationProps,
} from "./pagination.types";
import {
  paginationContentVariants,
  paginationEllipsisVariants,
  paginationLinkVariants,
  paginationVariants,
} from "./pagination.variants";

/**
 * Page navigation: a `<nav aria-label="Pagination">` around a list of links.
 * Plain markup (Server Component). Mark the current page with `isActive`.
 *
 * @example
 * <Pagination>
 *   <PaginationContent>
 *     <PaginationItem><PaginationPrevious href="?page=1" /></PaginationItem>
 *     <PaginationItem><PaginationLink href="?page=2" isActive>2</PaginationLink></PaginationItem>
 *     <PaginationItem><PaginationNext href="?page=3" /></PaginationItem>
 *   </PaginationContent>
 * </Pagination>
 */
export function Pagination({ className, ...props }: PaginationProps) {
  return (
    <nav
      data-slot="pagination"
      aria-label="Pagination"
      className={cn(paginationVariants(), className)}
      {...props}
    />
  );
}

export function PaginationContent({ className, ...props }: PaginationContentProps) {
  return <ul data-slot="pagination-content" className={cn(paginationContentVariants(), className)} {...props} />;
}

export function PaginationItem(props: PaginationItemProps) {
  return <li data-slot="pagination-item" {...props} />;
}

export function PaginationLink({ isActive = false, className, ...props }: PaginationLinkProps) {
  return (
    <a
      data-slot="pagination-link"
      aria-current={isActive ? "page" : undefined}
      className={cn(paginationLinkVariants({ active: isActive ? "true" : "false" }), className)}
      {...props}
    />
  );
}

export function PaginationPrevious({ className, children, ...props }: PaginationLinkProps) {
  return (
    <PaginationLink aria-label="Go to previous page" className={cn("ps-2", className)} {...props}>
      <ChevronLeftIcon />
      {children ?? <span className="hidden sm:block">Previous</span>}
    </PaginationLink>
  );
}

export function PaginationNext({ className, children, ...props }: PaginationLinkProps) {
  return (
    <PaginationLink aria-label="Go to next page" className={cn("pe-2", className)} {...props}>
      {children ?? <span className="hidden sm:block">Next</span>}
      <ChevronRightIcon />
    </PaginationLink>
  );
}

export function PaginationEllipsis({ className, ...props }: PaginationEllipsisProps) {
  return (
    <span
      data-slot="pagination-ellipsis"
      aria-hidden="true"
      className={cn(paginationEllipsisVariants(), className)}
      {...props}
    >
      …
      <span className="sr-only">More pages</span>
    </span>
  );
}
