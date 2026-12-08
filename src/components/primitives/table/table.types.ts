import type { ComponentPropsWithoutRef } from "react";

export type TableProps = ComponentPropsWithoutRef<"table"> & {
  /** Classes for the scroll wrapper around the `<table>`. */
  containerClassName?: string;
};
export type TableHeaderProps = ComponentPropsWithoutRef<"thead">;
export type TableBodyProps = ComponentPropsWithoutRef<"tbody">;
export type TableFooterProps = ComponentPropsWithoutRef<"tfoot">;
export type TableRowProps = ComponentPropsWithoutRef<"tr">;
export type TableHeadProps = ComponentPropsWithoutRef<"th">;
export type TableCellProps = ComponentPropsWithoutRef<"td">;
export type TableCaptionProps = ComponentPropsWithoutRef<"caption">;
