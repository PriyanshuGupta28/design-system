import { Avatar as BaseAvatar } from "@base-ui/react/avatar";

import { composeClassName } from "@/lib/utils";

import type {
  AvatarFallbackProps,
  AvatarImageProps,
  AvatarProps,
} from "./avatar.types";
import {
  avatarFallbackVariants,
  avatarImageVariants,
  avatarVariants,
} from "./avatar.variants";

/**
 * A round user image with a fallback (initials or an icon) while it loads or
 * if it fails. Built on Base UI Avatar. Give `AvatarImage` an `alt`.
 *
 * @example
 * <Avatar size="sm">
 *   <AvatarImage src={user.image} alt={user.name} />
 *   <AvatarFallback>JD</AvatarFallback>
 * </Avatar>
 */
export function Avatar({ size, className, ...props }: AvatarProps) {
  return (
    <BaseAvatar.Root
      data-slot="avatar"
      className={composeClassName(avatarVariants({ size }), className)}
      {...props}
    />
  );
}

/** The image; only shown once it has loaded. */
export function AvatarImage({ className, ...props }: AvatarImageProps) {
  return (
    <BaseAvatar.Image
      data-slot="avatar-image"
      className={composeClassName(avatarImageVariants(), className)}
      {...props}
    />
  );
}

/** Shown while the image loads or when it fails. Use `delay` to avoid a flash. */
export function AvatarFallback({ className, ...props }: AvatarFallbackProps) {
  return (
    <BaseAvatar.Fallback
      data-slot="avatar-fallback"
      className={composeClassName(avatarFallbackVariants(), className)}
      {...props}
    />
  );
}
