"use client";

import { useSyncExternalStore } from "react";

import { SITE_URL } from "../../_config/site";

const subscribe = () => () => {};

/** The address the page is served from, for commands to copy. `SITE_URL` until the page has hydrated. */
export function useSiteOrigin(): string {
  return useSyncExternalStore(subscribe, () => window.location.origin, () => SITE_URL);
}
