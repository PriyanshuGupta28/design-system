import type { ComponentPropsWithoutRef, ReactElement } from "react";

export type BreadcrumbProps = ComponentPropsWithoutRef<"nav">;
export type BreadcrumbListProps = ComponentPropsWithoutRef<"ol">;
export type BreadcrumbItemProps = ComponentPropsWithoutRef<"li">;
export type BreadcrumbPageProps = ComponentPropsWithoutRef<"span">;
export type BreadcrumbSeparatorProps = ComponentPropsWithoutRef<"li">;
export type BreadcrumbEllipsisProps = ComponentPropsWithoutRef<"span">;

export interface BreadcrumbLinkProps extends ComponentPropsWithoutRef<"a"> {
  /** Replace the `<a>` with another link component, e.g. `<Link href="/x" />`. */
  render?: ReactElement;
}
