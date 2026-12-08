import type { Avatar as BaseAvatar } from "@base-ui/react/avatar";

import type { VariantProps } from "@/lib/utils";

import type { avatarVariants } from "./avatar.variants";

export type AvatarVariantProps = VariantProps<typeof avatarVariants>;

export interface AvatarProps extends BaseAvatar.Root.Props, AvatarVariantProps {}

export type AvatarImageProps = BaseAvatar.Image.Props;
export type AvatarFallbackProps = BaseAvatar.Fallback.Props;
