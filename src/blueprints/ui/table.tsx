import type { ComponentProps, Ref } from "react";

import {
  TableCell as DsTableCell,
  TableHead as DsTableHead,
  TableRow as DsTableRow,
} from "@/components";

export {
  Table,
  TableBody,
  TableCaption,
  TableFooter,
  TableHeader,
} from "@/components";

/** Drag-and-drop examples hand these a generic `HTMLElement` ref, so the ref type is widened. */
type WithElementRef<T> = Omit<T, "ref"> & { ref?: Ref<HTMLElement> };

export function TableRow(props: WithElementRef<ComponentProps<"tr">>) {
  return <DsTableRow {...(props as ComponentProps<"tr">)} />;
}
export function TableHead(props: WithElementRef<ComponentProps<"th">>) {
  return <DsTableHead {...(props as ComponentProps<"th">)} />;
}
export function TableCell(props: WithElementRef<ComponentProps<"td">>) {
  return <DsTableCell {...(props as ComponentProps<"td">)} />;
}
