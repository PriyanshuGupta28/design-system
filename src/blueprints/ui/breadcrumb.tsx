import type { ComponentProps } from "react";

import { BreadcrumbLink as DsBreadcrumbLink } from "@/components";
import { splitAsChild } from "@/blueprints/lib/as-child";

export {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components";

export function BreadcrumbLink({
  asChild,
  children,
  ...props
}: ComponentProps<"a"> & { asChild?: boolean }) {
  const { render, children: content } = splitAsChild(asChild, children);
  return (
    <DsBreadcrumbLink render={render} {...props}>
      {content}
    </DsBreadcrumbLink>
  );
}
