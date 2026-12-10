import type { ReactNode } from "react";
import type { Slider as BaseSlider } from "@base-ui/react/slider";

export interface SliderProps<
  Value extends number | readonly number[] = number | readonly number[],
> extends BaseSlider.Root.Props<Value> {
  /**
   * Accessible name for each thumb, by index. Use it when there is no
   * `SliderLabel`, or to tell range thumbs apart ("Minimum price").
   */
  getAriaLabel?: BaseSlider.Thumb.Props["getAriaLabel"];
  /** Accessible value text for each thumb, e.g. "25 degrees". */
  getAriaValueText?: BaseSlider.Thumb.Props["getAriaValueText"];
  /**
   * Shows a small bubble above a thumb while it is dragged or focused with the
   * keyboard. Receives that thumb's value; return what the bubble should say.
   */
  thumbTooltip?: (value: number) => ReactNode;
}

export type SliderLabelProps = BaseSlider.Label.Props;
export type SliderValueProps = BaseSlider.Value.Props;
