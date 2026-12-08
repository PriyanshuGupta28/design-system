import type { Drawer as BaseDrawer } from "@base-ui/react/drawer";

export type DrawerSide = "left" | "right";

export interface DrawerProps extends Omit<BaseDrawer.Root.Props, "swipeDirection"> {
  /** Edge the drawer slides in from; also the swipe-to-dismiss direction. */
  side?: DrawerSide;
}

export type DrawerTriggerProps = BaseDrawer.Trigger.Props;

export interface DrawerContentProps extends BaseDrawer.Popup.Props {
  /** Extra classes for the backdrop. */
  backdropClassName?: string;
}

export type DrawerTitleProps = BaseDrawer.Title.Props;
export type DrawerDescriptionProps = BaseDrawer.Description.Props;
export type DrawerCloseProps = BaseDrawer.Close.Props;
