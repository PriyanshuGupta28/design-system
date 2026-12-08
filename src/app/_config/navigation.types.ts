export interface NavItem {
  title: string;
  href: string;
  /** Shown on overview pages. */
  description?: string;
}

export interface NavSection {
  title: string;
  items: readonly NavItem[];
}
