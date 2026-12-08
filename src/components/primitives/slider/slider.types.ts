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
}

export type SliderLabelProps = BaseSlider.Label.Props;
export type SliderValueProps = BaseSlider.Value.Props;
