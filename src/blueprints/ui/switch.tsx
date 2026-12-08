"use client";

import type { ComponentProps } from "react";

import { Switch as DsSwitch } from "@/components";

export function Switch(props: ComponentProps<typeof DsSwitch>) {
  return <DsSwitch {...props} />;
}
