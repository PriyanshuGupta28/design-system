import type { Toast as BaseToast } from "@base-ui/react/toast";
import type { ComponentPropsWithoutRef } from "react";

export type ToastProviderProps = BaseToast.Provider.Props;
export type ToastViewportProps = BaseToast.Viewport.Props;
export type ToastProps = BaseToast.Root.Props;
export type ToastContentProps = BaseToast.Content.Props;
export type ToastTitleProps = BaseToast.Title.Props;
export type ToastDescriptionProps = BaseToast.Description.Props;
export type ToastActionProps = BaseToast.Action.Props;
export type ToastCloseProps = BaseToast.Close.Props;

export interface ToastIconProps extends Omit<ComponentPropsWithoutRef<"span">, "children"> {
  /** The toast's `type`. Known types get their own icon; anything else gets a neutral info icon. */
  type?: string;
}

/** A toast in the manager's list (what `useToastManager().toasts` holds). */
export type ToastObject = BaseToast.Root.ToastObject;
