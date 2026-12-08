import type { Select as BaseSelect } from "@base-ui/react/select";

import type { VariantProps } from "@/lib/utils";

import type { selectTriggerVariants } from "./select.variants";

export type SelectProps<
  Value,
  Multiple extends boolean | undefined = false,
> = BaseSelect.Root.Props<Value, Multiple>;

export type SelectLabelProps = BaseSelect.Label.Props;

export type SelectTriggerVariantProps = VariantProps<
  typeof selectTriggerVariants
>;

export interface SelectTriggerProps
  extends BaseSelect.Trigger.Props,
    SelectTriggerVariantProps {}

export type SelectValueProps = BaseSelect.Value.Props;

export interface SelectContentProps
  extends BaseSelect.Popup.Props,
    Pick<
      BaseSelect.Positioner.Props,
      | "side"
      | "align"
      | "sideOffset"
      | "alignOffset"
      | "alignItemWithTrigger"
      | "collisionPadding"
    > {}

export type SelectItemProps = BaseSelect.Item.Props;
export type SelectGroupProps = BaseSelect.Group.Props;
export type SelectGroupLabelProps = BaseSelect.GroupLabel.Props;
export type SelectSeparatorProps = BaseSelect.Separator.Props;
