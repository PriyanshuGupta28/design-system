/**
 * The Origin examples, grouped for the /examples pages.
 * Generated once from Origin's registry metadata (tags). To add an example,
 * copy it to `src/blueprints/demos/` and add its id to a category below.
 */

export interface BlueprintCategory {
  /** URL segment: /examples/{slug} */
  slug: string;
  title: string;
  /** Example ids, e.g. "input-12" (file `examples/input-12.tsx`). */
  ids: readonly string[];
}

export const BLUEPRINT_CATEGORIES: readonly BlueprintCategory[] = [
  {
    slug: "accordion",
    title: "Accordion",
    ids: [
      "accordion-01", "accordion-02", "accordion-03", "accordion-04", "accordion-05", "accordion-06",
      "accordion-07", "accordion-08", "accordion-09", "accordion-10", "accordion-11", "accordion-12",
      "accordion-13", "accordion-14", "accordion-15", "accordion-16", "accordion-17", "accordion-18",
      "accordion-19", "accordion-20", "accordion-21", "accordion-22", "accordion-23",
    ],
  },
  {
    slug: "alert",
    title: "Alert",
    ids: [
      "alert-01", "alert-02", "alert-03", "alert-04", "alert-05", "alert-06",
      "alert-07", "alert-08", "alert-09", "alert-10", "alert-11", "alert-12",
      "alert-13", "alert-14", "alert-15",
    ],
  },
  {
    slug: "avatar",
    title: "Avatar",
    ids: [
      "avatar-01", "avatar-02", "avatar-03", "avatar-04", "avatar-05", "avatar-06",
      "avatar-07", "avatar-08", "avatar-09", "avatar-10", "avatar-11", "avatar-12",
      "avatar-13", "avatar-14", "avatar-15", "avatar-16", "avatar-17", "avatar-18",
      "avatar-19", "avatar-20", "avatar-21", "avatar-22", "avatar-23", "avatar-24",
      "avatar-25", "avatar-26", "avatar-27",
    ],
  },
  {
    slug: "badge",
    title: "Badge",
    ids: [
      "badge-01", "badge-02", "badge-03", "badge-04", "badge-05", "badge-06",
      "badge-07", "badge-08", "badge-09", "badge-10", "badge-11", "badge-12",
      "badge-13", "badge-14", "badge-15", "badge-16",
    ],
  },
  {
    slug: "banner",
    title: "Banner",
    ids: [
      "banner-01", "banner-02", "banner-03", "banner-04", "banner-05", "banner-06",
      "banner-07", "banner-08", "banner-09", "banner-10", "banner-11", "banner-12",
      "banner-13", "banner-14", "banner-15",
    ],
  },
  {
    slug: "breadcrumb",
    title: "Breadcrumb",
    ids: [
      "breadcrumb-01", "breadcrumb-02", "breadcrumb-03", "breadcrumb-04", "breadcrumb-05", "breadcrumb-06",
      "breadcrumb-07", "breadcrumb-08", "breadcrumb-09", "breadcrumb-10", "breadcrumb-11",
    ],
  },
  {
    slug: "button",
    title: "Button",
    ids: [
      "button-01", "button-02", "button-03", "button-04", "button-05", "button-06",
      "button-07", "button-08", "button-09", "button-10", "button-11", "button-12",
      "button-13", "button-14", "button-15", "button-16", "button-17", "button-18",
      "button-19", "button-20", "button-21", "button-22", "button-23", "button-24",
      "button-25", "button-26", "button-27", "button-28", "button-29", "button-30",
      "button-31", "button-32", "button-33", "button-34", "button-35", "button-36",
      "button-37", "button-38", "button-39", "button-40", "button-41", "button-42",
      "button-43", "button-44", "button-45", "button-46", "button-47", "button-48",
      "button-49", "button-50", "button-51", "button-52", "button-53", "button-54",
      "button-55", "button-56", "button-57", "button-58", "button-59", "button-60",
      "button-61", "button-62", "button-63", "button-64", "button-65", "button-66",
      "button-67", "button-68",
    ],
  },
  {
    slug: "calendar",
    title: "Calendar and date",
    ids: [
      "calendar-01", "calendar-02", "calendar-03", "calendar-04", "calendar-05", "calendar-06",
      "calendar-07", "calendar-08", "calendar-09", "calendar-10", "calendar-11", "calendar-12",
      "calendar-13", "calendar-14", "calendar-15", "calendar-16", "calendar-17", "calendar-18",
      "calendar-19", "calendar-20", "calendar-21", "calendar-22", "calendar-23", "calendar-24",
      "calendar-25", "calendar-26", "calendar-27", "calendar-28", "calendar-29", "calendar-30",
      "calendar-31", "calendar-32", "calendar-33",
    ],
  },
  {
    slug: "checkbox",
    title: "Checkbox",
    ids: [
      "checkbox-01", "checkbox-02", "checkbox-03", "checkbox-04", "checkbox-05", "checkbox-06",
      "checkbox-07", "checkbox-08", "checkbox-09", "checkbox-10", "checkbox-11", "checkbox-12",
      "checkbox-13", "checkbox-14", "checkbox-15", "checkbox-16", "checkbox-17", "checkbox-18",
      "checkbox-19", "checkbox-20", "checkbox-21", "checkbox-22", "checkbox-23", "checkbox-24",
      "checkbox-25", "checkbox-26",
    ],
  },
  {
    slug: "dialog",
    title: "Dialog",
    ids: [
      "dialog-01", "dialog-02", "dialog-03", "dialog-04", "dialog-05", "dialog-06",
      "dialog-07", "dialog-08", "dialog-09", "dialog-10", "dialog-11", "dialog-12",
      "dialog-13", "dialog-14", "dialog-15", "dialog-16", "dialog-17", "dialog-18",
      "dialog-19", "dialog-20", "dialog-21", "dialog-22", "dialog-23", "dialog-24",
    ],
  },
  {
    slug: "dropdown",
    title: "Dropdown menu",
    ids: [
      "dropdown-01", "dropdown-02", "dropdown-03", "dropdown-04", "dropdown-05", "dropdown-06",
      "dropdown-07", "dropdown-08", "dropdown-09", "dropdown-10", "dropdown-11", "dropdown-12",
      "dropdown-13", "dropdown-14", "dropdown-15", "dropdown-16", "dropdown-17", "dropdown-18",
    ],
  },
  {
    slug: "crop",
    title: "Image cropper",
    ids: [
      "crop-01", "crop-02", "crop-03", "crop-04", "crop-05", "crop-06",
      "crop-07", "crop-08", "crop-09", "crop-10", "crop-11", "crop-12",
      "crop-13", "crop-14",
    ],
  },
  {
    slug: "input",
    title: "Input",
    ids: [
      "input-01", "input-02", "input-03", "input-04", "input-05", "input-06",
      "input-07", "input-08", "input-09", "input-10", "input-11", "input-12",
      "input-13", "input-14", "input-15", "input-16", "input-17", "input-18",
      "input-19", "input-20", "input-21", "input-22", "input-23", "input-24",
      "input-25", "input-26", "input-27", "input-28", "input-29", "input-30",
      "input-31", "input-32", "input-33", "input-34", "input-35", "input-36",
      "input-37", "input-38", "input-39", "input-40", "input-41", "input-42",
      "input-43", "input-44",
    ],
  },
  {
    slug: "notification",
    title: "Notification",
    ids: [
      "notification-01", "notification-02", "notification-03", "notification-04", "notification-05", "notification-06",
      "notification-07", "notification-08", "notification-09", "notification-10", "notification-11", "notification-12",
      "notification-13", "notification-14", "notification-15", "notification-16", "notification-17", "notification-18",
      "notification-19", "notification-20", "notification-21", "notification-22", "notification-23", "notification-24",
      "notification-25",
    ],
  },
  {
    slug: "otp",
    title: "OTP",
    ids: [
      "otp-01", "otp-02", "otp-03", "otp-04", "otp-05", "otp-06",
    ],
  },
  {
    slug: "pagination",
    title: "Pagination",
    ids: [
      "pagination-01", "pagination-02", "pagination-03", "pagination-04", "pagination-05", "pagination-06",
      "pagination-07", "pagination-08", "pagination-09", "pagination-10", "pagination-11", "pagination-12",
      "pagination-13", "pagination-14", "pagination-15",
    ],
  },
  {
    slug: "popover",
    title: "Popover",
    ids: [
      "popover-01", "popover-02", "popover-03", "popover-04", "popover-05", "popover-06",
      "popover-07", "popover-08", "popover-09", "popover-10", "popover-11", "popover-12",
    ],
  },
  {
    slug: "radio",
    title: "Radio group",
    ids: [
      "radio-01", "radio-02", "radio-03", "radio-04", "radio-05", "radio-06",
      "radio-07", "radio-08", "radio-09", "radio-10", "radio-11", "radio-12",
      "radio-13", "radio-14", "radio-15", "radio-16", "radio-17", "radio-18",
      "radio-19", "radio-20", "radio-21", "radio-22", "radio-23",
    ],
  },
  {
    slug: "select",
    title: "Select",
    ids: [
      "select-01", "select-02", "select-03", "select-04", "select-05", "select-06",
      "select-07", "select-08", "select-09", "select-10", "select-11", "select-12",
      "select-13", "select-14", "select-15", "select-16", "select-17", "select-18",
      "select-19", "select-20", "select-21", "select-22", "select-23", "select-24",
      "select-25", "select-26", "select-27", "select-28", "select-29", "select-30",
      "select-31", "select-32", "select-33", "select-34", "select-35", "select-36",
      "select-37", "select-38", "select-39", "select-40", "select-41", "select-42",
      "select-43", "select-44", "select-45", "select-46", "select-47", "select-48",
      "select-49", "select-50", "select-51", "select-52", "select-53", "select-54",
      "select-55", "select-56",
    ],
  },
  {
    slug: "slider",
    title: "Slider",
    ids: [
      "slider-01", "slider-02", "slider-03", "slider-04", "slider-05", "slider-06",
      "slider-07", "slider-08", "slider-09", "slider-10", "slider-11", "slider-12",
      "slider-13", "slider-14", "slider-15", "slider-16", "slider-17", "slider-18",
      "slider-19", "slider-20", "slider-21", "slider-22", "slider-23", "slider-24",
      "slider-25", "slider-26", "slider-27", "slider-28", "slider-29", "slider-30",
    ],
  },
  {
    slug: "stepper",
    title: "Stepper",
    ids: [
      "stepper-01", "stepper-02", "stepper-03", "stepper-04", "stepper-05", "stepper-06",
      "stepper-07", "stepper-08", "stepper-09", "stepper-10", "stepper-11", "stepper-12",
      "stepper-13", "stepper-14", "stepper-15", "stepper-16", "stepper-17", "stepper-18",
      "stepper-19", "stepper-20",
    ],
  },
  {
    slug: "switch",
    title: "Switch",
    ids: [
      "switch-01", "switch-02", "switch-03", "switch-04", "switch-05", "switch-06",
      "switch-07", "switch-08", "switch-09", "switch-10", "switch-11", "switch-12",
      "switch-13", "switch-14", "switch-15", "switch-16", "switch-17", "switch-18",
      "switch-19", "switch-20",
    ],
  },
  {
    slug: "table",
    title: "Table",
    ids: [
      "table-01", "table-02", "table-03", "table-04", "table-05", "table-06",
      "table-07", "table-08", "table-09", "table-10", "table-11", "table-12",
      "table-13", "table-14", "table-15", "table-16", "table-17", "table-18",
      "table-19", "table-20", "table-21", "table-22", "table-23",
    ],
  },
  {
    slug: "tabs",
    title: "Tabs",
    ids: [
      "tabs-01", "tabs-02", "tabs-03", "tabs-04", "tabs-05", "tabs-06",
      "tabs-07", "tabs-08", "tabs-09", "tabs-10", "tabs-11", "tabs-12",
      "tabs-13", "tabs-14", "tabs-15", "tabs-16", "tabs-17", "tabs-18",
      "tabs-19", "tabs-20", "tabs-21", "tabs-22", "tabs-23",
    ],
  },
  {
    slug: "textarea",
    title: "Textarea",
    ids: [
      "textarea-01", "textarea-02", "textarea-03", "textarea-04", "textarea-05", "textarea-06",
      "textarea-07", "textarea-08", "textarea-09", "textarea-10", "textarea-11", "textarea-12",
      "textarea-13", "textarea-14", "textarea-15", "textarea-16", "textarea-17", "textarea-18",
      "textarea-19", "textarea-20", "textarea-21", "textarea-22",
    ],
  },
  {
    slug: "timeline",
    title: "Timeline",
    ids: [
      "timeline-01", "timeline-02", "timeline-03", "timeline-04", "timeline-05", "timeline-06",
      "timeline-07", "timeline-08", "timeline-09", "timeline-10", "timeline-11", "timeline-12",
      "timeline-13", "timeline-14", "timeline-15",
    ],
  },
  {
    slug: "tooltip",
    title: "Tooltip",
    ids: [
      "tooltip-01", "tooltip-02", "tooltip-03", "tooltip-04", "tooltip-05", "tooltip-06",
      "tooltip-07", "tooltip-08", "tooltip-09", "tooltip-10", "tooltip-11", "tooltip-12",
      "tooltip-13", "tooltip-14", "tooltip-15",
    ],
  },
  {
    slug: "other",
    title: "More",
    ids: [
      "other-01", "other-02", "other-03", "other-04", "other-05", "other-06",
      "other-07", "other-08", "other-09", "other-10", "other-11", "other-12",
      "other-13", "other-14", "other-15", "other-16", "other-17", "other-18",
      "other-19", "other-20", "other-21", "other-22", "other-23", "other-24",
      "other-25", "other-26", "other-27", "other-28", "other-29", "other-30",
      "other-31", "other-32", "other-33", "other-34", "other-35", "other-36",
      "other-37", "other-38", "other-39", "other-40", "other-41", "other-42",
      "other-43", "other-44",
    ],
  },
];

export const BLUEPRINT_COUNT = 599;
