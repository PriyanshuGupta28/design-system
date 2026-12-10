import { Slider as BaseSlider } from "@base-ui/react/slider";

import { composeClassName } from "@/lib/utils";

import type {
  SliderLabelProps,
  SliderProps,
  SliderValueProps,
} from "./slider.types";
import {
  sliderControlVariants,
  sliderIndicatorVariants,
  sliderLabelVariants,
  sliderThumbTooltipVariants,
  sliderThumbVariants,
  sliderTrackVariants,
  sliderValueVariants,
  sliderVariants,
} from "./slider.variants";

/**
 * Picks a number, or a range when `value`/`defaultValue` is an array (one
 * thumb is rendered per value). Built on Base UI Slider.
 * Children (e.g. `SliderLabel`, `SliderValue`) render above the track.
 * Name it with a `SliderLabel` or `getAriaLabel`.
 *
 * @example
 * <Slider defaultValue={[20, 80]} getAriaLabel={(i) => (i === 0 ? "Minimum" : "Maximum")}>
 *   <div className="flex justify-between">
 *     <SliderLabel>Price</SliderLabel>
 *     <SliderValue />
 *   </div>
 * </Slider>
 */
export function Slider<Value extends number | readonly number[]>({
  getAriaLabel,
  getAriaValueText,
  thumbTooltip,
  className,
  children,
  ...props
}: SliderProps<Value>) {
  const values = props.value ?? props.defaultValue;
  const thumbCount = Array.isArray(values) ? values.length : 1;

  return (
    <BaseSlider.Root
      data-slot="slider"
      // Keep the wide thumbs inside the control at min and max.
      thumbAlignment="edge"
      className={composeClassName(sliderVariants(), className)}
      {...props}
    >
      {children}
      <BaseSlider.Control
        data-slot="slider-control"
        className={sliderControlVariants()}
      >
        <BaseSlider.Track
          data-slot="slider-track"
          className={sliderTrackVariants()}
        >
          <BaseSlider.Indicator
            data-slot="slider-indicator"
            className={sliderIndicatorVariants()}
          />
          {Array.from({ length: thumbCount }, (_, index) => (
            <BaseSlider.Thumb
              key={index}
              index={index}
              getAriaLabel={getAriaLabel}
              getAriaValueText={getAriaValueText}
              data-slot="slider-thumb"
              className={sliderThumbVariants()}
            >
              {thumbTooltip ? (
                <BaseSlider.Value
                  data-slot="slider-thumb-tooltip"
                  aria-hidden="true"
                  className={sliderThumbTooltipVariants()}
                >
                  {(_formatted, thumbValues) => thumbTooltip(thumbValues[index] ?? 0)}
                </BaseSlider.Value>
              ) : null}
            </BaseSlider.Thumb>
          ))}
        </BaseSlider.Track>
      </BaseSlider.Control>
    </BaseSlider.Root>
  );
}

/** Visible label, linked to every thumb. */
export function SliderLabel({ className, ...props }: SliderLabelProps) {
  return (
    <BaseSlider.Label
      data-slot="slider-label"
      className={composeClassName(sliderLabelVariants(), className)}
      {...props}
    />
  );
}

/** The current value as text (an `<output>`); pass a function child to format it. */
export function SliderValue({ className, ...props }: SliderValueProps) {
  return (
    <BaseSlider.Value
      data-slot="slider-value"
      className={composeClassName(sliderValueVariants(), className)}
      {...props}
    />
  );
}
