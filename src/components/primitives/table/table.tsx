import { cn } from "@/lib/utils";

import type {
  TableBodyProps,
  TableCaptionProps,
  TableCellProps,
  TableFooterProps,
  TableHeaderProps,
  TableHeadProps,
  TableProps,
  TableRowProps,
} from "./table.types";
import {
  tableBodyVariants,
  tableCaptionVariants,
  tableCellVariants,
  tableContainerVariants,
  tableFooterVariants,
  tableHeaderVariants,
  tableHeadVariants,
  tableRowVariants,
  tableVariants,
} from "./table.variants";

/**
 * A semantic data table inside a horizontal scroll wrapper. Plain markup
 * (Server Component). Use `TableHead` for column headers (add `scope` if needed).
 *
 * @example
 * <Table>
 *   <TableHeader><TableRow><TableHead>Name</TableHead></TableRow></TableHeader>
 *   <TableBody><TableRow><TableCell>Ada</TableCell></TableRow></TableBody>
 * </Table>
 */
export function Table({ className, containerClassName, ...props }: TableProps) {
  return (
    <div
      data-slot="table-container"
      className={cn(tableContainerVariants(), containerClassName)}
    >
      <table data-slot="table" className={cn(tableVariants(), className)} {...props} />
    </div>
  );
}

export function TableHeader({ className, ...props }: TableHeaderProps) {
  return <thead data-slot="table-header" className={cn(tableHeaderVariants(), className)} {...props} />;
}

export function TableBody({ className, ...props }: TableBodyProps) {
  return <tbody data-slot="table-body" className={cn(tableBodyVariants(), className)} {...props} />;
}

export function TableFooter({ className, ...props }: TableFooterProps) {
  return <tfoot data-slot="table-footer" className={cn(tableFooterVariants(), className)} {...props} />;
}

export function TableRow({ className, ...props }: TableRowProps) {
  return <tr data-slot="table-row" className={cn(tableRowVariants(), className)} {...props} />;
}

export function TableHead({ className, ...props }: TableHeadProps) {
  return <th data-slot="table-head" className={cn(tableHeadVariants(), className)} {...props} />;
}

export function TableCell({ className, ...props }: TableCellProps) {
  return <td data-slot="table-cell" className={cn(tableCellVariants(), className)} {...props} />;
}

export function TableCaption({ className, ...props }: TableCaptionProps) {
  return <caption data-slot="table-caption" className={cn(tableCaptionVariants(), className)} {...props} />;
}
