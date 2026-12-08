"use client";

import type { ComponentProps } from "react";

import { Input as DsInput } from "@/components";

/**
 * Origin's `<Input type=… />`, rendered with our Input. The native numeric
 * `size` attribute is dropped (our `size` is the sm/md/lg variant).
 */
export function Input({
  size: _nativeSize,
  ...props
}: Omit<ComponentProps<typeof DsInput>, "size"> & { size?: number | string }) {
  return <DsInput {...props} />;
}
