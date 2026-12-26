export interface NavItem {
  title: string;
  href: string;
  /** Shown on overview pages. */
  description?: string;
}

export interface NavSection {
  title: string;
  items: readonly NavItem[];
  /** A "Made by" line under the group's items in the header dropdown. */
  credit?: NavItem;
}
