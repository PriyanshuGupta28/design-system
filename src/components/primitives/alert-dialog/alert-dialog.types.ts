import type { AlertDialog as BaseAlertDialog } from "@base-ui/react/alert-dialog";

export type AlertDialogProps = BaseAlertDialog.Root.Props;
export type AlertDialogTriggerProps = BaseAlertDialog.Trigger.Props;

export interface AlertDialogContentProps extends BaseAlertDialog.Popup.Props {
  /** Extra classes for the backdrop. */
  backdropClassName?: string;
}

export type AlertDialogTitleProps = BaseAlertDialog.Title.Props;
export type AlertDialogDescriptionProps = BaseAlertDialog.Description.Props;
export type AlertDialogCloseProps = BaseAlertDialog.Close.Props;
