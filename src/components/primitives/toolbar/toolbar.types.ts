import type { Toolbar as BaseToolbar } from "@base-ui/react/toolbar";

import type { VariantProps } from "@/lib/utils";

import type { toolbarButtonVariants } from "./toolbar.variants";

export type ToolbarButtonVariantProps = VariantProps<
  typeof toolbarButtonVariants
>;

export type ToolbarProps = BaseToolbar.Root.Props;
export type ToolbarGroupProps = BaseToolbar.Group.Props;
export interface ToolbarButtonProps
  extends BaseToolbar.Button.Props,
    ToolbarButtonVariantProps {}
export interface ToolbarLinkProps
  extends BaseToolbar.Link.Props,
    ToolbarButtonVariantProps {}
export type ToolbarSeparatorProps = BaseToolbar.Separator.Props;
export type ToolbarInputProps = BaseToolbar.Input.Props;
