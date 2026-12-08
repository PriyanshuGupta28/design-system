import type { Switch as BaseSwitch } from "@base-ui/react/switch";

/** The track renders its own thumb, so it takes no children. */
export interface SwitchProps extends Omit<BaseSwitch.Root.Props, "children"> {
  /** Extra classes for the thumb. */
  thumbClassName?: string;
}
