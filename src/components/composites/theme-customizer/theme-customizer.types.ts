import type { ReactElement } from "react";

export interface ThemeCustomizerProps {
  /** Accessible name of the button that opens the panel. */
  "aria-label"?: string;
  className?: string;
  /** Replaces the default palette button, e.g. `<Button variant="ghost">Colour</Button>`. */
  trigger?: ReactElement;
}
