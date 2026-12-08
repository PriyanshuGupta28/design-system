import { Dialog as BaseDialog } from "@base-ui/react/dialog";

import { cn, composeClassName } from "@/lib/utils";

import type {
  DialogCloseProps,
  DialogContentProps,
  DialogDescriptionProps,
  DialogProps,
  DialogTitleProps,
  DialogTriggerProps,
} from "./dialog.types";
import {
  dialogBackdropVariants,
  dialogContentVariants,
  dialogDescriptionVariants,
  dialogTitleVariants,
  dialogViewportVariants,
} from "./dialog.variants";

/**
 * A modal window centred over the page. Built on Base UI Dialog (focus
 * trapped, scroll locked, Esc and outside click close it).
 * Always render a `DialogTitle` inside `DialogContent`.
 *
 * @example
 * <Dialog>
 *   <DialogTrigger render={<Button variant="outline" />}>Edit profile</DialogTrigger>
 *   <DialogContent>
 *     <DialogTitle>Edit profile</DialogTitle>
 *     <DialogDescription>Changes are saved when you click Save.</DialogDescription>
 *     <DialogClose render={<Button />}>Save</DialogClose>
 *   </DialogContent>
 * </Dialog>
 */
export function Dialog(props: DialogProps) {
  return <BaseDialog.Root {...props} />;
}

/** Opens the dialog. Compose with `Button` via `render`. */
export function DialogTrigger(props: DialogTriggerProps) {
  return <BaseDialog.Trigger data-slot="dialog-trigger" {...props} />;
}

/** Portal + backdrop + centred panel. */
export function DialogContent({
  className,
  backdropClassName,
  ...props
}: DialogContentProps) {
  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop
        data-slot="dialog-backdrop"
        className={cn(dialogBackdropVariants(), backdropClassName)}
      />
      <BaseDialog.Viewport
        data-slot="dialog-viewport"
        className={dialogViewportVariants()}
      >
        <BaseDialog.Popup
          data-slot="dialog-content"
          className={composeClassName(dialogContentVariants(), className)}
          {...props}
        />
      </BaseDialog.Viewport>
    </BaseDialog.Portal>
  );
}

/** Accessible name of the dialog. Required. */
export function DialogTitle({ className, ...props }: DialogTitleProps) {
  return (
    <BaseDialog.Title
      data-slot="dialog-title"
      className={composeClassName(dialogTitleVariants(), className)}
      {...props}
    />
  );
}

/** Optional supporting text, announced with the title. */
export function DialogDescription({
  className,
  ...props
}: DialogDescriptionProps) {
  return (
    <BaseDialog.Description
      data-slot="dialog-description"
      className={composeClassName(dialogDescriptionVariants(), className)}
      {...props}
    />
  );
}

/** Closes the dialog. Compose with `Button` via `render`. */
export function DialogClose(props: DialogCloseProps) {
  return <BaseDialog.Close data-slot="dialog-close" {...props} />;
}
