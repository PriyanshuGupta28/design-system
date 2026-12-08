import type { ComponentPropsWithoutRef } from "react";

import type { VariantProps } from "@/lib/utils";

import type { badgeVariants } from "./badge.variants";

export type BadgeVariantProps = VariantProps<typeof badgeVariants>;

export interface BadgeProps
  extends ComponentPropsWithoutRef<"span">,
    BadgeVariantProps {}
