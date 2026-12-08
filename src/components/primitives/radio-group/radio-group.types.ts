import type { Radio as BaseRadio } from "@base-ui/react/radio";
import type { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";

export type RadioGroupProps<Value = unknown> = BaseRadioGroup.Props<Value>;

/** The item renders its own indicator dot, so it takes no children. */
export interface RadioGroupItemProps<Value = unknown>
  extends Omit<BaseRadio.Root.Props<Value>, "children"> {
  /** Extra classes for the indicator dot. */
  indicatorClassName?: string;
}
