import type { Autocomplete as BaseAutocomplete } from "@base-ui/react/autocomplete";

import type { VariantProps } from "@/lib/utils";

import type { autocompleteInputVariants } from "./autocomplete.variants";

type AutocompleteRootProps<ItemValue> = Omit<
  BaseAutocomplete.Root.Props<ItemValue>,
  "items"
>;

/** A flat list of items. */
export interface AutocompleteProps<ItemValue>
  extends AutocompleteRootProps<ItemValue> {
  /** The items to filter. Nullish entries are not supported. */
  items?: readonly ItemValue[];
}

/** Items split into groups (`{ items: [...] }[]`), rendered with `AutocompleteGroup`. */
export interface AutocompleteGroupedProps<
  Items extends readonly { items: readonly unknown[] }[],
> extends AutocompleteRootProps<Items[number]["items"][number]> {
  /** The groups of items to filter. */
  items: Items;
}

export type AutocompleteInputVariantProps = Omit<
  VariantProps<typeof autocompleteInputVariants>,
  "actions"
>;

export interface AutocompleteInputProps
  extends Omit<BaseAutocomplete.Input.Props, "size">,
    AutocompleteInputVariantProps {
  /** Shows a button that opens the list. Default `false`. */
  showTrigger?: boolean;
  /** Shows a button that clears the text (only visible when there is some). Default `false`. */
  showClear?: boolean;
  /** Accessible name of the trigger button. */
  triggerLabel?: string;
  /** Accessible name of the clear button. */
  clearLabel?: string;
}

export type AutocompleteTriggerProps = BaseAutocomplete.Trigger.Props;
export type AutocompleteClearProps = BaseAutocomplete.Clear.Props;
export type AutocompleteValueProps = BaseAutocomplete.Value.Props;

export interface AutocompleteContentProps
  extends BaseAutocomplete.Popup.Props,
    Pick<
      BaseAutocomplete.Positioner.Props,
      "side" | "align" | "sideOffset" | "alignOffset" | "collisionPadding"
    > {}

export type AutocompleteListProps = BaseAutocomplete.List.Props;
export type AutocompleteItemProps = BaseAutocomplete.Item.Props;
export type AutocompleteEmptyProps = BaseAutocomplete.Empty.Props;
export type AutocompleteStatusProps = BaseAutocomplete.Status.Props;
export type AutocompleteGroupProps = BaseAutocomplete.Group.Props;
export type AutocompleteGroupLabelProps = BaseAutocomplete.GroupLabel.Props;
export type AutocompleteCollectionProps = BaseAutocomplete.Collection.Props;
export type AutocompleteSeparatorProps = BaseAutocomplete.Separator.Props;
