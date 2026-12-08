"use client";

import type { ComponentProps } from "react";

import {
  Dialog as DsDialog,
  DialogClose as DsDialogClose,
  DialogContent as DsDialogContent,
  DialogDescription as DsDialogDescription,
  DialogTitle as DsDialogTitle,
  DialogTrigger as DsDialogTrigger,
} from "@/components";
import { CloseIcon } from "@/icons";
import { cn } from "@/lib/utils";
import { splitAsChild } from "@/blueprints/lib/as-child";

export function Dialog({
  onOpenChange,
  ...props
}: Omit<ComponentProps<typeof DsDialog>, "onOpenChange" | "children"> & {
  onOpenChange?: (open: boolean) => void;
  children?: React.ReactNode;
}) {
  return <DsDialog onOpenChange={onOpenChange ? (open) => onOpenChange(open) : undefined} {...props} />;
}

export function DialogTrigger({
  asChild,
  children,
  ...props
}: ComponentProps<typeof DsDialogTrigger> & { asChild?: boolean }) {
  const { render, children: content, nonNative } = splitAsChild(asChild, children);
  return (
    <DsDialogTrigger render={render} nativeButton={render ? !nonNative : undefined} {...props}>
      {content}
    </DsDialogTrigger>
  );
}

export function DialogClose({
  asChild,
  children,
  ...props
}: ComponentProps<typeof DsDialogClose> & { asChild?: boolean }) {
  const { render, children: content, nonNative } = splitAsChild(asChild, children);
  return (
    <DsDialogClose render={render} nativeButton={render ? !nonNative : undefined} {...props}>
      {content}
    </DsDialogClose>
  );
}

/** Origin's DialogContent draws its own close button in the corner. */
export function DialogContent({
  children,
  onOpenAutoFocus: _onOpenAutoFocus,
  ...props
}: ComponentProps<typeof DsDialogContent> & {
  /** Radix hook for the initial focus; accepted for compatibility, not used. */
  onOpenAutoFocus?: (event: Event) => void;
}) {
  return (
    <DsDialogContent {...props}>
      {children}
      <DsDialogClose
        aria-label="Close"
        className={cn(
          "absolute top-3 right-3 inline-flex size-8 items-center justify-center rounded-md",
          "text-muted-foreground transition-colors duration-fast ease-standard",
          "hover:bg-muted hover:text-foreground",
          "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring",
        )}
      >
        <CloseIcon />
      </DsDialogClose>
    </DsDialogContent>
  );
}

export function DialogHeader({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="dialog-header" className={cn("flex flex-col gap-1.5 text-left", className)} {...props} />;
}

export function DialogFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}
      {...props}
    />
  );
}

export function DialogTitle({
  asChild,
  children,
  ...props
}: ComponentProps<typeof DsDialogTitle> & { asChild?: boolean }) {
  const { render, children: content } = splitAsChild(asChild, children);
  return (
    <DsDialogTitle render={render} {...props}>
      {content}
    </DsDialogTitle>
  );
}

export function DialogDescription({
  asChild,
  children,
  ...props
}: ComponentProps<typeof DsDialogDescription> & { asChild?: boolean }) {
  const { render, children: content } = splitAsChild(asChild, children);
  return (
    <DsDialogDescription render={render} {...props}>
      {content}
    </DsDialogDescription>
  );
}
