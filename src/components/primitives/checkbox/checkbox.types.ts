import type { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";

/** The box renders its own indicator, so it takes no children. */
export interface CheckboxProps extends Omit<BaseCheckbox.Root.Props, "children"> {
  /** Extra classes for the indicator inside the box. */
  indicatorClassName?: string;
}
