import { Menu as BaseMenu } from "@base-ui/react/menu";
import { Menubar as BaseMenubar } from "@base-ui/react/menubar";

import { composeClassName } from "@/lib/utils";

import type { MenubarProps, MenubarTriggerProps } from "./menubar.types";
import { menubarTriggerVariants, menubarVariants } from "./menubar.variants";

/**
 * A horizontal (or vertical) bar of application menus, with arrow-key
 * navigation between them. Built on Base UI Menubar. Its children are our
 * `Menu` parts (`Menu`, `MenuContent`, `MenuItem`…); use `MenubarTrigger`
 * as each menu's trigger. Give the bar an `aria-label`.
 *
 * @example
 * <Menubar aria-label="Editor">
 *   <Menu>
 *     <MenubarTrigger>File</MenubarTrigger>
 *     <MenuContent>
 *       <MenuItem onClick={save}>Save</MenuItem>
 *     </MenuContent>
 *   </Menu>
 * </Menubar>
 */
export function Menubar({ className, ...props }: MenubarProps) {
  return (
    <BaseMenubar
      data-slot="menubar"
      className={composeClassName(menubarVariants(), className)}
      {...props}
    />
  );
}

/** A `MenuTrigger` styled for the bar. Place it inside a `Menu` within `Menubar`. */
export function MenubarTrigger({ className, ...props }: MenubarTriggerProps) {
  return (
    <BaseMenu.Trigger
      data-slot="menubar-trigger"
      className={composeClassName(menubarTriggerVariants(), className)}
      {...props}
    />
  );
}
