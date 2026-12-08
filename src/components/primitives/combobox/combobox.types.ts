import type { Combobox as BaseCombobox } from "@base-ui/react/combobox";

import type { VariantProps } from "@/lib/utils";

import type {
  comboboxChipsVariants,
  comboboxInputVariants,
} from "./combobox.variants";

export type ComboboxProps<
  Value,
  Multiple extends boolean | undefined = false,
  Item = Value,
> = BaseCombobox.Root.Props<Value, Multiple, Item>;

export type ComboboxLabelProps = BaseCombobox.Label.Props;

export type ComboboxInputVariantProps = Omit<
  VariantProps<typeof comboboxInputVariants>,
  "actions"
>;

export interface ComboboxInputProps
  extends Omit<BaseCombobox.Input.Props, "size">,
    ComboboxInputVariantProps {
  /** Shows a button that opens the list. Default `true`. */
  showTrigger?: boolean;
  /** Shows a button that clears the value (only visible when there is one). Default `false`. */
  showClear?: boolean;
  /** Accessible name of the trigger button. */
  triggerLabel?: string;
  /** Accessible name of the clear button. */
  clearLabel?: string;
}

export type ComboboxTriggerProps = BaseCombobox.Trigger.Props;
export type ComboboxClearProps = BaseCombobox.Clear.Props;
export type ComboboxValueProps = BaseCombobox.Value.Props;

export type ComboboxChipsVariantProps = VariantProps<
  typeof comboboxChipsVariants
>;

export interface ComboboxChipsProps
  extends BaseCombobox.InputGroup.Props,
    ComboboxChipsVariantProps {}

export interface ComboboxChipProps extends BaseCombobox.Chip.Props {
  /** Accessible name of the remove button, e.g. "Remove TypeScript". */
  removeLabel?: string;
}

export type ComboboxChipsInputProps = BaseCombobox.Input.Props;

export interface ComboboxContentProps
  extends BaseCombobox.Popup.Props,
    Pick<
      BaseCombobox.Positioner.Props,
      "side" | "align" | "sideOffset" | "alignOffset" | "collisionPadding"
    > {}

export type ComboboxListProps = BaseCombobox.List.Props;
export type ComboboxItemProps = BaseCombobox.Item.Props;
export type ComboboxEmptyProps = BaseCombobox.Empty.Props;
export type ComboboxStatusProps = BaseCombobox.Status.Props;
export type ComboboxGroupProps = BaseCombobox.Group.Props;
export type ComboboxGroupLabelProps = BaseCombobox.GroupLabel.Props;
export type ComboboxCollectionProps = BaseCombobox.Collection.Props;
export type ComboboxSeparatorProps = BaseCombobox.Separator.Props;
