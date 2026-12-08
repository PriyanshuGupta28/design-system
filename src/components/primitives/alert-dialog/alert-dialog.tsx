import { AlertDialog as BaseAlertDialog } from "@base-ui/react/alert-dialog";

import { cn, composeClassName } from "@/lib/utils";

import type {
  AlertDialogCloseProps,
  AlertDialogContentProps,
  AlertDialogDescriptionProps,
  AlertDialogProps,
  AlertDialogTitleProps,
  AlertDialogTriggerProps,
} from "./alert-dialog.types";
import {
  alertDialogBackdropVariants,
  alertDialogContentVariants,
  alertDialogDescriptionVariants,
  alertDialogTitleVariants,
  alertDialogViewportVariants,
} from "./alert-dialog.variants";

/**
 * A modal that asks the user to confirm or cancel an action. Built on Base UI
 * AlertDialog: unlike `Dialog`, an outside click does not dismiss it.
 * Always render an `AlertDialogTitle` and `AlertDialogDescription`.
 *
 * @example
 * <AlertDialog>
 *   <AlertDialogTrigger render={<Button variant="danger" />}>Delete</AlertDialogTrigger>
 *   <AlertDialogContent>
 *     <AlertDialogTitle>Delete project?</AlertDialogTitle>
 *     <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
 *     <div className="flex justify-end gap-2">
 *       <AlertDialogClose render={<Button variant="ghost" />}>Cancel</AlertDialogClose>
 *       <Button variant="danger" onClick={remove}>Delete</Button>
 *     </div>
 *   </AlertDialogContent>
 * </AlertDialog>
 */
export function AlertDialog(props: AlertDialogProps) {
  return <BaseAlertDialog.Root {...props} />;
}

/** Opens the alert dialog. Compose with `Button` via `render`. */
export function AlertDialogTrigger(props: AlertDialogTriggerProps) {
  return <BaseAlertDialog.Trigger data-slot="alert-dialog-trigger" {...props} />;
}

/** Portal + backdrop + centred panel. */
export function AlertDialogContent({
  className,
  backdropClassName,
  ...props
}: AlertDialogContentProps) {
  return (
    <BaseAlertDialog.Portal>
      <BaseAlertDialog.Backdrop
        data-slot="alert-dialog-backdrop"
        className={cn(alertDialogBackdropVariants(), backdropClassName)}
      />
      <BaseAlertDialog.Viewport
        data-slot="alert-dialog-viewport"
        className={alertDialogViewportVariants()}
      >
        <BaseAlertDialog.Popup
          data-slot="alert-dialog-content"
          className={composeClassName(alertDialogContentVariants(), className)}
          {...props}
        />
      </BaseAlertDialog.Viewport>
    </BaseAlertDialog.Portal>
  );
}

/** Accessible name of the alert dialog. Required. */
export function AlertDialogTitle({ className, ...props }: AlertDialogTitleProps) {
  return (
    <BaseAlertDialog.Title
      data-slot="alert-dialog-title"
      className={composeClassName(alertDialogTitleVariants(), className)}
      {...props}
    />
  );
}

/** Explains the consequence of the action, announced with the title. */
export function AlertDialogDescription({
  className,
  ...props
}: AlertDialogDescriptionProps) {
  return (
    <BaseAlertDialog.Description
      data-slot="alert-dialog-description"
      className={composeClassName(alertDialogDescriptionVariants(), className)}
      {...props}
    />
  );
}

/** Closes the alert dialog (e.g. Cancel). Compose with `Button` via `render`. */
export function AlertDialogClose(props: AlertDialogCloseProps) {
  return <BaseAlertDialog.Close data-slot="alert-dialog-close" {...props} />;
}
