"use client";

import type { ComponentProps } from "react";

import {
  AlertDialog as DsAlertDialog,
  AlertDialogClose,
  AlertDialogContent as DsAlertDialogContent,
  AlertDialogDescription as DsAlertDialogDescription,
  AlertDialogTitle as DsAlertDialogTitle,
  AlertDialogTrigger as DsAlertDialogTrigger,
} from "@/components";
import { cn, composeClassName } from "@/lib/utils";
import { buttonVariants } from "@/blueprints/ui/button";
import { splitAsChild } from "@/blueprints/lib/as-child";

export function AlertDialog({
  onOpenChange,
  ...props
}: Omit<ComponentProps<typeof DsAlertDialog>, "onOpenChange"> & {
  onOpenChange?: (open: boolean) => void;
}) {
  return <DsAlertDialog onOpenChange={onOpenChange ? (open) => onOpenChange(open) : undefined} {...props} />;
}

export function AlertDialogTrigger({
  asChild,
  children,
  ...props
}: ComponentProps<typeof DsAlertDialogTrigger> & { asChild?: boolean }) {
  const { render, children: content, nonNative } = splitAsChild(asChild, children);
  return (
    <DsAlertDialogTrigger render={render} nativeButton={render ? !nonNative : undefined} {...props}>
      {content}
    </DsAlertDialogTrigger>
  );
}

export function AlertDialogContent(props: ComponentProps<typeof DsAlertDialogContent>) {
  return <DsAlertDialogContent {...props} />;
}

export function AlertDialogHeader({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("flex flex-col gap-1.5 text-left", className)} {...props} />;
}

export function AlertDialogFooter({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)} {...props} />;
}

export function AlertDialogTitle(props: ComponentProps<typeof DsAlertDialogTitle>) {
  return <DsAlertDialogTitle {...props} />;
}

export function AlertDialogDescription(props: ComponentProps<typeof DsAlertDialogDescription>) {
  return <DsAlertDialogDescription {...props} />;
}

/** Confirms. Both Action and Cancel close the dialog; Action is the primary button. */
export function AlertDialogAction({ className, ...props }: ComponentProps<typeof AlertDialogClose>) {
  return <AlertDialogClose className={composeClassName(buttonVariants(), className)} {...props} />;
}

export function AlertDialogCancel({ className, ...props }: ComponentProps<typeof AlertDialogClose>) {
  return <AlertDialogClose className={composeClassName(buttonVariants({ variant: "outline" }), className)} {...props} />;
}
