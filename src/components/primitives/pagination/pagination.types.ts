import type { ComponentPropsWithoutRef } from "react";

export type PaginationProps = ComponentPropsWithoutRef<"nav">;
export type PaginationContentProps = ComponentPropsWithoutRef<"ul">;
export type PaginationItemProps = ComponentPropsWithoutRef<"li">;
export type PaginationEllipsisProps = ComponentPropsWithoutRef<"span">;

export interface PaginationLinkProps extends ComponentPropsWithoutRef<"a"> {
  /** Marks the current page (`aria-current="page"`) and outlines it. */
  isActive?: boolean;
}
