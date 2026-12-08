import type { Meter as BaseMeter } from "@base-ui/react/meter";

export interface MeterProps extends BaseMeter.Root.Props {
  /** Extra classes for the track. */
  trackClassName?: string;
  /** Extra classes for the filled indicator. */
  indicatorClassName?: string;
}

export type MeterLabelProps = BaseMeter.Label.Props;
export type MeterValueProps = BaseMeter.Value.Props;
