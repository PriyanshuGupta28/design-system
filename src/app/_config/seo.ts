import type { Metadata } from "next";

import { BLUEPRINT_CATEGORIES } from "@/blueprints/registry";

import { DOCS_NAV } from "./docs-navigation";
import { SITE, SITE_URL } from "./site";

/** Tagline used in titles and structured data. */
export const TAGLINE = "React design system and component library";

/** Terms every page shares: what people type when they look for a library like this. */
export const BASE_KEYWORDS = [
  "react design system",
  "react component library",
  "react ui components",
  "react ui kit",
  "tailwind css components",
  "base ui components",
  "accessible react components",
  "typescript component library",
  "shadcn alternative",
  "open source design system",
] as const;

/** Absolute URL for a path on this site. */
export function absoluteUrl(path = "/") {
  return new URL(path, SITE_URL).toString();
}

/** `/og/...` path of the share image for a page. Static PNGs, built once. */
export function ogImagePath(type: "home" | "components" | "blueprints" | "docs", slug: string) {
  return `/og/${type}/${slug}`;
}

/* -------------------------------------------------------------------------- */
/* Components                                                                  */
/* -------------------------------------------------------------------------- */

interface ComponentEntry {
  slug: string;
  title: string;
  summary: string;
  group: string;
}

const COMPONENTS: readonly ComponentEntry[] = DOCS_NAV.flatMap((section) =>
  section.items
    .filter((item) => item.href.startsWith("/components/"))
    .map((item) => ({
      slug: item.href.slice("/components/".length),
      title: item.title,
      summary: item.description ?? "",
      group: section.title,
    })),
);

/** Extra search phrases per component: the names people use for the same thing. */
const COMPONENT_ALIASES: Readonly<Record<string, readonly string[]>> = {
  button: ["react button component", "react button variants", "loading button react"],
  toggle: ["react toggle button", "react toggle component"],
  "toggle-group": ["react segmented control", "react button group", "react toggle group"],
  toolbar: ["react toolbar component"],
  field: ["react form field", "react form validation"],
  fieldset: ["react fieldset component"],
  form: ["react form component", "react form validation"],
  input: ["react input component", "react text input", "tailwind input"],
  textarea: ["react textarea component", "react text area", "tailwind textarea"],
  checkbox: ["react checkbox component", "react indeterminate checkbox", "tailwind checkbox"],
  "checkbox-group": ["react checkbox group", "react multi select checkboxes"],
  "radio-group": ["react radio button", "react radio group", "react radio component"],
  switch: ["react switch component", "react toggle switch", "tailwind toggle switch"],
  "number-field": ["react number input", "react number stepper", "react quantity input"],
  "otp-field": ["react otp input", "react verification code input", "react pin input"],
  slider: ["react slider component", "react range slider", "tailwind range slider"],
  select: ["react select component", "react dropdown select", "tailwind select"],
  combobox: ["react combobox", "react searchable select", "react multi select"],
  autocomplete: ["react autocomplete", "react autosuggest", "react search input"],
  dialog: ["react dialog component", "react modal", "tailwind modal"],
  "alert-dialog": ["react confirm dialog", "react alert dialog", "react confirmation modal"],
  drawer: ["react drawer component", "react bottom sheet", "react side panel"],
  popover: ["react popover component", "tailwind popover"],
  tooltip: ["react tooltip component", "tailwind tooltip"],
  "preview-card": ["react hover card", "react link preview"],
  menu: ["react dropdown menu", "react menu component", "tailwind dropdown menu"],
  "context-menu": ["react context menu", "react right click menu"],
  menubar: ["react menubar"],
  "navigation-menu": ["react navigation menu", "react navbar", "react mega menu"],
  tabs: ["react tabs component", "tailwind tabs"],
  breadcrumb: ["react breadcrumb component", "tailwind breadcrumb"],
  pagination: ["react pagination component", "tailwind pagination"],
  card: ["react card component", "tailwind card"],
  badge: ["react badge component", "tailwind badge"],
  table: ["react table component", "tailwind table", "react data table"],
  accordion: ["react accordion component", "tailwind accordion", "react faq accordion"],
  collapsible: ["react collapsible", "react expandable section"],
  avatar: ["react avatar component", "react avatar group", "tailwind avatar"],
  separator: ["react divider", "react separator"],
  progress: ["react progress bar", "react progress component"],
  meter: ["react meter", "react gauge"],
  "scroll-area": ["react scroll area", "react custom scrollbar"],
  toast: ["react toast notifications", "react toast component", "react snackbar"],
};

export function allComponents() {
  return COMPONENTS;
}

export function componentSeo(slug: string) {
  const entry = COMPONENTS.find((item) => item.slug === slug);
  if (!entry) throw new Error(`No docs entry for component "${slug}"`);
  const aliases = COMPONENT_ALIASES[slug] ?? [`react ${entry.title.toLowerCase()} component`];
  return { ...entry, keywords: [...aliases, ...BASE_KEYWORDS] };
}

/** Metadata for `/components/{slug}`. */
export function componentMetadata(slug: string): Metadata {
  const { title, summary, keywords } = componentSeo(slug);
  const pageTitle = `React ${title} Component`;
  const description = `${summary} An accessible React ${title.toLowerCase()} built on Base UI and Tailwind CSS, with TypeScript types, live examples and copy-paste code. Free and open source.`;
  return pageMetadata({
    title: pageTitle,
    description,
    path: `/components/${slug}`,
    keywords,
    image: ogImagePath("components", slug),
  });
}

/* -------------------------------------------------------------------------- */
/* Blueprints                                                                  */
/* -------------------------------------------------------------------------- */

/** What each blueprint category is called in a search, beyond its own title. */
const BLUEPRINT_ALIASES: Readonly<Record<string, { noun: string; also: readonly string[] }>> = {
  accordion: { noun: "accordion", also: ["react faq", "react expandable list", "react collapse"] },
  alert: { noun: "alert", also: ["react alert banner", "react notification message", "react callout"] },
  avatar: { noun: "avatar", also: ["react avatar group", "react user avatar", "react profile picture"] },
  badge: { noun: "badge", also: ["react status badge", "react tag", "react chip", "react label"] },
  banner: { noun: "banner", also: ["react announcement banner", "react cookie banner", "react promo bar"] },
  breadcrumb: { noun: "breadcrumb", also: ["react breadcrumbs", "react navigation trail"] },
  button: { noun: "button", also: ["react button group", "react split button", "react icon button", "react loading button"] },
  calendar: { noun: "calendar", also: ["react date picker", "react date range picker", "react event calendar", "react datepicker"] },
  checkbox: { noun: "checkbox", also: ["react checkbox group", "react checkbox tree", "react custom checkbox"] },
  crop: { noun: "image cropper", also: ["react image cropper", "react image crop", "react image picker", "react avatar cropper", "react photo crop", "react crop image upload"] },
  dialog: { noun: "dialog", also: ["react modal", "react modal dialog", "react popup", "react confirm dialog"] },
  dropdown: { noun: "dropdown menu", also: ["react dropdown", "react dropdown menu", "react context menu", "react action menu"] },
  input: { noun: "input", also: ["react input field", "react text input", "react form input", "react password input", "react search input", "react phone input"] },
  notification: { noun: "notification", also: ["react toast", "react snackbar", "react toast notification"] },
  other: { noun: "UI", also: ["react file upload", "react tree view", "react navbar", "react navigation bar", "react drag and drop upload"] },
  otp: { noun: "OTP input", also: ["react otp input", "react verification code input", "react pin input", "react 2fa input"] },
  pagination: { noun: "pagination", also: ["react pagination component", "react table pagination", "react pager"] },
  popover: { noun: "popover", also: ["react popover component", "react popup", "react floating panel"] },
  radio: { noun: "radio button", also: ["react radio group", "react radio cards", "react custom radio"] },
  select: { noun: "select", also: ["react select dropdown", "react combobox", "react multi select", "react searchable select", "react autocomplete"] },
  slider: { noun: "slider", also: ["react range slider", "react dual slider", "react price range slider"] },
  stepper: { noun: "stepper", also: ["react stepper component", "react wizard", "react multi step form", "react progress steps"] },
  switch: { noun: "switch", also: ["react toggle switch", "react toggle", "react on off switch"] },
  table: { noun: "table", also: ["react data table", "react table component", "react sortable table", "tanstack table"] },
  tabs: { noun: "tabs", also: ["react tabs component", "react tab navigation", "react vertical tabs"] },
  textarea: { noun: "textarea", also: ["react textarea component", "react text area", "react auto resize textarea", "react comment box"] },
  timeline: { noun: "timeline", also: ["react timeline component", "react activity feed", "react vertical timeline"] },
  tooltip: { noun: "tooltip", also: ["react tooltip component", "react hover card", "react popover tooltip"] },
};

export function blueprintSeo(slug: string) {
  const category = BLUEPRINT_CATEGORIES.find((item) => item.slug === slug);
  if (!category) return null;
  const alias = BLUEPRINT_ALIASES[slug] ?? { noun: category.title.toLowerCase(), also: [] };
  const count = category.ids.length;
  const noun = alias.noun;
  const nouns = pluralNoun(noun);
  return {
    category,
    count,
    noun,
    nouns,
    keywords: [
      ...new Set([
        `react ${noun}`,
        `react ${noun} component`,
        `${noun} tailwind css`,
        `free react ${nouns}`,
        ...alias.also,
        ...BASE_KEYWORDS,
      ]),
    ],
  };
}

/** Metadata for `/blueprints/{slug}`. */
export function blueprintMetadata(slug: string): Metadata {
  const seo = blueprintSeo(slug);
  if (!seo) return { title: "Blueprints" };
  const { count, noun, nouns, keywords } = seo;
  return pageMetadata({
    title: `${count} React ${nouns}: Free Tailwind CSS Examples`,
    description: `${count} free React ${noun} examples built with Tailwind CSS and Base UI: accessible, themeable with tokens, and ready to copy into your project. Open source, TypeScript.`,
    path: `/blueprints/${slug}`,
    keywords,
    image: ogImagePath("blueprints", slug),
  });
}

function pluralNoun(noun: string) {
  if (noun === "UI") return "UI components";
  return noun.endsWith("s") ? noun : `${noun}s`;
}

/* -------------------------------------------------------------------------- */
/* Shared                                                                      */
/* -------------------------------------------------------------------------- */

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: readonly string[];
  image: string;
  /** Use the title as is, without the `· Vane` suffix. */
  absoluteTitle?: boolean;
}

/** Title, description, keywords, canonical, Open Graph and Twitter card in one place. */
export function pageMetadata({
  title,
  description,
  path,
  keywords,
  image,
  absoluteTitle,
}: PageMetadataInput): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} · ${SITE.name}`;
  const images = [
    { url: image, width: 1200, height: 630, alt: title, type: "image/png" },
  ];
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: keywords ? [...keywords] : undefined,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: "en_US",
      title: fullTitle,
      description,
      url: path,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [{ url: image, alt: title }],
    },
  };
}
