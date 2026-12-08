import { Toast as BaseToast } from "@base-ui/react/toast";

import {
  AlertTriangleIcon,
  CheckCircleIcon,
  CloseIcon,
  InfoIcon,
  SpinnerIcon,
  XCircleIcon,
} from "@/icons";
import { cn, composeClassName } from "@/lib/utils";

import type {
  ToastActionProps,
  ToastCloseProps,
  ToastContentProps,
  ToastDescriptionProps,
  ToastIconProps,
  ToastProps,
  ToastProviderProps,
  ToastTitleProps,
  ToastViewportProps,
} from "./toast.types";
import {
  toastActionVariants,
  toastCloseVariants,
  toastContentVariants,
  toastDescriptionVariants,
  toastIconVariants,
  toastTitleVariants,
  toastVariants,
  toastViewportVariants,
} from "./toast.variants";

/**
 * Holds the toast queue. Wrap the app once (e.g. in the root layout) and
 * render a `ToastViewport` with a `ToastList` inside it. Built on Base UI Toast.
 * Then call `useToastManager().add({ title, description })` from any client
 * component below it (or pass a `createToastManager()` instance as
 * `toastManager` to add toasts from outside React).
 *
 * @example
 * // app/layout.tsx
 * <ToastProvider>
 *   {children}
 *   <ToastViewport>
 *     <ToastList />
 *   </ToastViewport>
 * </ToastProvider>
 *
 * // any client component
 * const toastManager = useToastManager();
 * toastManager.add({
 *   title: "Saved",
 *   description: "Your changes are live.",
 *   actionProps: { children: "Undo", onClick: undo },
 * });
 */
export function ToastProvider(props: ToastProviderProps) {
  return <BaseToast.Provider {...props} />;
}

/**
 * Portal + fixed bottom-right landmark region (F6 jumps into it).
 * Put `ToastList` inside, or map `useToastManager().toasts` to `Toast`s yourself.
 */
export function ToastViewport({ className, ...props }: ToastViewportProps) {
  return (
    <BaseToast.Portal>
      <BaseToast.Viewport
        data-slot="toast-viewport"
        className={composeClassName(toastViewportVariants(), className)}
        {...props}
      />
    </BaseToast.Portal>
  );
}

/**
 * One toast surface. Swipe down or right to dismiss. The toast's `type`
 * (`"success" | "warning" | "danger"`) tints its border.
 */
export function Toast({ className, ...props }: ToastProps) {
  return (
    <BaseToast.Root
      data-slot="toast"
      className={composeClassName(toastVariants(), className)}
      {...props}
    />
  );
}

/** Layout row inside a `Toast`. */
export function ToastContent({ className, ...props }: ToastContentProps) {
  return (
    <BaseToast.Content
      data-slot="toast-content"
      className={composeClassName(toastContentVariants(), className)}
      {...props}
    />
  );
}

const TOAST_ICONS = {
  success: { tone: "success", icon: <CheckCircleIcon /> },
  warning: { tone: "warning", icon: <AlertTriangleIcon /> },
  danger: { tone: "danger", icon: <XCircleIcon /> },
  error: { tone: "danger", icon: <XCircleIcon /> },
  loading: { tone: "loading", icon: <SpinnerIcon /> },
} as const;

/** Plain toasts (no `type`) get a quiet info icon so every title lines up. */
const DEFAULT_ICON = { tone: "loading", icon: <InfoIcon /> } as const;

/**
 * Status icon for a toast's `type`: success, warning, danger (or `error`,
 * which is what `toastManager.promise` sets on failure) and loading (the
 * pending state of a promise toast). Any other type gets a neutral info icon.
 * Decorative: the title carries the meaning.
 */
export function ToastIcon({ type, className, ...props }: ToastIconProps) {
  const entry =
    (type ? TOAST_ICONS[type as keyof typeof TOAST_ICONS] : undefined) ?? DEFAULT_ICON;

  return (
    <span
      data-slot="toast-icon"
      className={cn(toastIconVariants({ type: entry.tone }), className)}
      {...props}
    >
      {entry.icon}
    </span>
  );
}

/** Toast heading; defaults to the toast's `title`. */
export function ToastTitle({ className, ...props }: ToastTitleProps) {
  return (
    <BaseToast.Title
      data-slot="toast-title"
      className={composeClassName(toastTitleVariants(), className)}
      {...props}
    />
  );
}

/** Toast body text; defaults to the toast's `description`. */
export function ToastDescription({
  className,
  ...props
}: ToastDescriptionProps) {
  return (
    <BaseToast.Description
      data-slot="toast-description"
      className={composeClassName(toastDescriptionVariants(), className)}
      {...props}
    />
  );
}

/** Action button; renders only when the toast has `actionProps` or children. */
export function ToastAction({ className, ...props }: ToastActionProps) {
  return (
    <BaseToast.Action
      data-slot="toast-action"
      className={composeClassName(toastActionVariants(), className)}
      {...props}
    />
  );
}

/** Dismisses the toast. Defaults to a close icon labelled "Close". */
export function ToastClose({
  className,
  children,
  "aria-label": ariaLabel = "Close",
  ...props
}: ToastCloseProps) {
  return (
    <BaseToast.Close
      data-slot="toast-close"
      aria-label={ariaLabel}
      className={composeClassName(toastCloseVariants(), className)}
      {...props}
    >
      {children ?? <CloseIcon />}
    </BaseToast.Close>
  );
}

/**
 * Returns the reactive `toasts` list and `add`/`update`/`close`/`promise`. Client components only.
 * `promise(p, { loading, success, error })` shows a loading toast, then turns
 * it into a success or error toast when `p` settles.
 */
export const useToastManager = BaseToast.useToastManager;

/** Creates a toast manager usable outside React; pass it to `ToastProvider`. */
export const createToastManager = BaseToast.createToastManager;
