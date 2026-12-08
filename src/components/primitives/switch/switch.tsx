import { Switch as BaseSwitch } from "@base-ui/react/switch";

import { cn, composeClassName } from "@/lib/utils";

import type { SwitchProps } from "./switch.types";
import { switchThumbVariants, switchVariants } from "./switch.variants";

/**
 * An on/off toggle for settings that apply immediately. Built on Base UI Switch.
 * Label it with `FieldLabel` or a wrapping `<label>`.
 *
 * @example
 * <Field name="notifications">
 *   <FieldLabel>
 *     Notifications
 *     <Switch defaultChecked />
 *   </FieldLabel>
 * </Field>
 */
export function Switch({ className, thumbClassName, ...props }: SwitchProps) {
  return (
    <BaseSwitch.Root
      data-slot="switch"
      className={composeClassName(switchVariants(), className)}
      {...props}
    >
      <BaseSwitch.Thumb
        data-slot="switch-thumb"
        className={cn(switchThumbVariants(), thumbClassName)}
      />
    </BaseSwitch.Root>
  );
}
