"use client";

import { Drawer as BaseDrawer } from "@base-ui/react/drawer";
import { createContext, useContext } from "react";

import { cn, composeClassName } from "@/lib/utils";

import type {
  DrawerCloseProps,
  DrawerContentProps,
  DrawerDescriptionProps,
  DrawerProps,
  DrawerSide,
  DrawerTitleProps,
  DrawerTriggerProps,
} from "./drawer.types";
import {
  drawerBackdropVariants,
  drawerPopupVariants,
  drawerViewportVariants,
} from "./drawer.variants";

const DrawerSideContext = createContext<DrawerSide>("left");

/**
 * A panel that slides in from the left or right edge, with swipe-to-dismiss.
 * Built on Base UI Drawer (modal: focus trapped, scroll locked, Esc closes).
 * Always render a `DrawerTitle` inside `DrawerContent`.
 *
 * @example
 * <Drawer side="left">
 *   <DrawerTrigger render={<Button variant="ghost" size="icon" />}>…</DrawerTrigger>
 *   <DrawerContent>
 *     <DrawerTitle>Menu</DrawerTitle>
 *   </DrawerContent>
 * </Drawer>
 */
export function Drawer({ side = "left", ...props }: DrawerProps) {
  return (
    <DrawerSideContext value={side}>
      <BaseDrawer.Root swipeDirection={side} {...props} />
    </DrawerSideContext>
  );
}

/** Opens the drawer. Compose with `Button` via `render`. */
export function DrawerTrigger(props: DrawerTriggerProps) {
  return <BaseDrawer.Trigger data-slot="drawer-trigger" {...props} />;
}

/** Portal + backdrop + sliding panel. */
export function DrawerContent({
  className,
  backdropClassName,
  children,
  ...props
}: DrawerContentProps) {
  const side = useContext(DrawerSideContext);

  return (
    <BaseDrawer.Portal>
      <BaseDrawer.Backdrop
        data-slot="drawer-backdrop"
        className={cn(drawerBackdropVariants(), backdropClassName)}
      />
      <BaseDrawer.Viewport className={drawerViewportVariants({ side })}>
        <BaseDrawer.Popup
          data-slot="drawer-content"
          className={composeClassName(drawerPopupVariants({ side }), className)}
          {...props}
        >
          <BaseDrawer.Content className="flex flex-1 flex-col">
            {children}
          </BaseDrawer.Content>
        </BaseDrawer.Popup>
      </BaseDrawer.Viewport>
    </BaseDrawer.Portal>
  );
}

/** Accessible name of the drawer. Required. */
export function DrawerTitle({ className, ...props }: DrawerTitleProps) {
  return (
    <BaseDrawer.Title
      data-slot="drawer-title"
      className={composeClassName("text-base font-semibold", className)}
      {...props}
    />
  );
}

/** Optional supporting text, announced with the title. */
export function DrawerDescription({
  className,
  ...props
}: DrawerDescriptionProps) {
  return (
    <BaseDrawer.Description
      data-slot="drawer-description"
      className={composeClassName("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

/** Closes the drawer. Compose with `Button` via `render`. */
export function DrawerClose(props: DrawerCloseProps) {
  return <BaseDrawer.Close data-slot="drawer-close" {...props} />;
}
