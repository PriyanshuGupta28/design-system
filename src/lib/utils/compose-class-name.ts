import { cn } from "./cn";

/** Base UI accepts `className` as a string or as a function of component state. */
export type StatefulClassName<State> =
  | string
  | ((state: State) => string | undefined)
  | undefined;

/**
 * Merges design-system classes with a consumer `className` that may be a
 * Base UI state function. Use in every Base UI wrapper.
 *
 * @example
 * <BaseToggle className={composeClassName(toggleVariants({ size }), className)} />
 */
export function composeClassName<State>(
  base: string,
  className: StatefulClassName<State>,
): StatefulClassName<State> {
  if (typeof className === "function") {
    return (state: State) => cn(base, className(state));
  }
  return cn(base, className);
}
