import type { Dialog as BaseDialog } from "@base-ui/react/dialog";

export type DialogProps = BaseDialog.Root.Props;
export type DialogTriggerProps = BaseDialog.Trigger.Props;

export interface DialogContentProps extends BaseDialog.Popup.Props {
  /** Extra classes for the backdrop. */
  backdropClassName?: string;
}

export type DialogTitleProps = BaseDialog.Title.Props;
export type DialogDescriptionProps = BaseDialog.Description.Props;
export type DialogCloseProps = BaseDialog.Close.Props;
