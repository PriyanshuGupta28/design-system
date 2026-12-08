/** Keyboard focus ring. Every focusable surface uses one of these. */
export const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

/** When the focusable element is nested inside (e.g. a slider thumb's hidden input). */
export const focusRingWithin =
  "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring";

/** For controls inside a tight container (toolbar, toggle group, list item). */
export const focusRingInset =
  "focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-ring";
