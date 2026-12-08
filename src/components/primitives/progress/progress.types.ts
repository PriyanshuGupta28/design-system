import type { Progress as BaseProgress } from "@base-ui/react/progress";

export interface ProgressProps extends BaseProgress.Root.Props {
  /** Extra classes for the track. */
  trackClassName?: string;
  /** Extra classes for the filled indicator. */
  indicatorClassName?: string;
}

export type ProgressLabelProps = BaseProgress.Label.Props;
export type ProgressValueProps = BaseProgress.Value.Props;
