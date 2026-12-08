import { Meter as BaseMeter } from "@base-ui/react/meter";

import { cn, composeClassName } from "@/lib/utils";

import type {
  MeterLabelProps,
  MeterProps,
  MeterValueProps,
} from "./meter.types";
import {
  meterIndicatorVariants,
  meterLabelVariants,
  meterTrackVariants,
  meterValueVariants,
  meterVariants,
} from "./meter.variants";

/**
 * A graphical display of a value within a known range (disk usage, battery).
 * Built on Base UI Meter. Renders its own track and indicator; add
 * `MeterLabel` and `MeterValue` as children. Use `Progress` for task progress.
 *
 * @example
 * <Meter value={24}>
 *   <MeterLabel>Storage used</MeterLabel>
 *   <MeterValue />
 * </Meter>
 */
export function Meter({
  className,
  trackClassName,
  indicatorClassName,
  children,
  ...props
}: MeterProps) {
  return (
    <BaseMeter.Root
      data-slot="meter"
      className={composeClassName(meterVariants(), className)}
      {...props}
    >
      {children}
      <BaseMeter.Track
        data-slot="meter-track"
        className={cn(meterTrackVariants(), trackClassName)}
      >
        <BaseMeter.Indicator
          data-slot="meter-indicator"
          className={cn(meterIndicatorVariants(), indicatorClassName)}
        />
      </BaseMeter.Track>
    </BaseMeter.Root>
  );
}

/** Accessible label of the meter. */
export function MeterLabel({ className, ...props }: MeterLabelProps) {
  return (
    <BaseMeter.Label
      data-slot="meter-label"
      className={composeClassName(meterLabelVariants(), className)}
      {...props}
    />
  );
}

/** Formatted current value (a percentage by default; see `format` on `Meter`). */
export function MeterValue({ className, ...props }: MeterValueProps) {
  return (
    <BaseMeter.Value
      data-slot="meter-value"
      className={composeClassName(meterValueVariants(), className)}
      {...props}
    />
  );
}
