import type { NavItem, NavSection } from "./navigation.types";

const component = (title: string, slug: string, description: string): NavItem => ({
  title,
  href: `/components/${slug}`,
  description,
});

/**
 * Docs sidebar (desktop), mobile menu and /components overview.
 * Single source of truth: every page under src/app/(docs)/components/{slug}
 * has exactly one entry here, and every entry has a page.
 */
export const DOCS_NAV: readonly NavSection[] = [
  {
    title: "Getting started",
    items: [
      { title: "Overview", href: "/components" },
      { title: "MCP server", href: "/docs/mcp" },
      { title: "Agent skill", href: "/docs/skill" },
    ],
  },
  {
    title: "Foundations",
    items: [
      { title: "Colours", href: "/docs/colors" },
      { title: "Typography", href: "/docs/typography" },
    ],
  },
  {
    title: "Actions",
    items: [
      component("Button", "button", "Triggers an action. Six variants, four sizes, loading state."),
      component("Toggle", "toggle", "A two-state button that can be on or off."),
      component("Toggle Group", "toggle-group", "A set of toggles with single or multiple selection."),
      component("Toolbar", "toolbar", "Groups buttons and controls with arrow-key navigation."),
    ],
  },
  {
    title: "Forms",
    items: [
      component("Field", "field", "Label, description and error wiring for any control."),
      component("Fieldset", "fieldset", "Groups related fields under a shared legend."),
      component("Form", "form", "Native form with Base UI validation and error handling."),
      component("Input", "input", "Single-line text input in three sizes."),
      component("Textarea", "textarea", "A multi-line text field with the same surface as Input."),
      component("Checkbox", "checkbox", "Binary choice with an indeterminate state."),
      component("Checkbox Group", "checkbox-group", "Shared state for a list of checkboxes."),
      component("Radio Group", "radio-group", "Exactly one choice from a short list."),
      component("Switch", "switch", "Turns a setting on or off immediately."),
      component("Number Field", "number-field", "Numeric input with steppers and scrubbing."),
      component("OTP Field", "otp-field", "One-time passcode entry, one character per slot."),
      component("Slider", "slider", "Picks a value or a range by dragging."),
      component("Select", "select", "Picks one option from a list in a popup."),
      component("Combobox", "combobox", "Searchable select, single or multiple values."),
      component("Autocomplete", "autocomplete", "Text input with filtered suggestions."),
    ],
  },
  {
    title: "Overlays",
    items: [
      component("Dialog", "dialog", "A modal window over the page."),
      component("Alert Dialog", "alert-dialog", "A modal that requires a decision."),
      component("Drawer", "drawer", "A panel that slides in from the edge."),
      component("Popover", "popover", "Rich content anchored to a trigger."),
      component("Tooltip", "tooltip", "A short label on hover or focus."),
      component("Preview Card", "preview-card", "A link preview shown on hover."),
    ],
  },
  {
    title: "Menus & navigation",
    items: [
      component("Menu", "menu", "A list of actions in a dropdown."),
      component("Context Menu", "context-menu", "A menu opened by right-click or long-press."),
      component("Menubar", "menubar", "A horizontal bar of application menus."),
      component("Navigation Menu", "navigation-menu", "Site navigation with rich dropdown panels."),
      component("Tabs", "tabs", "Switches between related panels."),
      component("Breadcrumb", "breadcrumb", "Shows where the user is in a hierarchy."),
      component("Pagination", "pagination", "Links to move between pages of results."),
    ],
  },
  {
    title: "Data display",
    items: [
      component("Card", "card", "A lit surface that groups related content."),
      component("Badge", "badge", "A small status or count label."),
      component("Table", "table", "A semantic data table."),
      component("Accordion", "accordion", "Stacked headings that expand their panels."),
      component("Collapsible", "collapsible", "Shows and hides one panel."),
      component("Avatar", "avatar", "A user image with a fallback."),
      component("Separator", "separator", "Visually divides content."),
      component("Scroll Area", "scroll-area", "A scroll container with custom scrollbars."),
    ],
  },
  {
    title: "Feedback",
    items: [
      component("Progress", "progress", "Shows how far a task has got."),
      component("Meter", "meter", "Shows a value within a known range."),
      component("Toast", "toast", "Brief, non-blocking notifications."),
    ],
  },
];

/** The component categories: the sections whose pages are components, not guides. */
export const COMPONENT_SECTIONS = DOCS_NAV.filter(
  (section) => section.items.some((item) => item.href.startsWith("/components/")),
);
