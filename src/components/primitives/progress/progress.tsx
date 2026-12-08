import { Progress as BaseProgress } from "@base-ui/react/progress";

import { cn, composeClassName } from "@/lib/utils";

import type {
  ProgressLabelProps,
  ProgressProps,
  ProgressValueProps,
} from "./progress.types";
import {
  progressIndicatorVariants,
  progressLabelVariants,
  progressTrackVariants,
  progressValueVariants,
  progressVariants,
} from "./progress.variants";

/**
 * Shows the completion of a task (upload, export). Built on Base UI Progress.
 * Renders its own track and indicator; add `ProgressLabel` and
 * `ProgressValue` as children. Pass `value={null}` when the amount is unknown.
 *
 * @example
 * <Progress value={progress}>
 *   <ProgressLabel>Exporting data</ProgressLabel>
 *   <ProgressValue />
 * </Progress>
 */
export function Progress({
  className,
  trackClassName,
  indicatorClassName,
  children,
  ...props
}: ProgressProps) {
  return (
    <BaseProgress.Root
      data-slot="progress"
      className={composeClassName(progressVariants(), className)}
      {...props}
    >
      {children}
      <BaseProgress.Track
        data-slot="progress-track"
        className={cn(progressTrackVariants(), trackClassName)}
      >
        <BaseProgress.Indicator
          data-slot="progress-indicator"
          className={cn(progressIndicatorVariants(), indicatorClassName)}
        />
      </BaseProgress.Track>
    </BaseProgress.Root>
  );
}

/** Accessible label of the progress bar. */
export function ProgressLabel({ className, ...props }: ProgressLabelProps) {
  return (
    <BaseProgress.Label
      data-slot="progress-label"
      className={composeClassName(progressLabelVariants(), className)}
      {...props}
    />
  );
}

/** Formatted current value (a percentage by default; see `format` on `Progress`). */
export function ProgressValue({ className, ...props }: ProgressValueProps) {
  return (
    <BaseProgress.Value
      data-slot="progress-value"
      className={composeClassName(progressValueVariants(), className)}
      {...props}
    />
  );
}
