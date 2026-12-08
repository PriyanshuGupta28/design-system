import { Autocomplete as BaseAutocomplete } from "@base-ui/react/autocomplete";
import type { JSX } from "react";

import { ChevronsUpDownIcon, CloseIcon } from "@/icons";
import { popupPositioner } from "@/lib/recipes";
import { composeClassName } from "@/lib/utils";

import type {
  AutocompleteClearProps,
  AutocompleteCollectionProps,
  AutocompleteContentProps,
  AutocompleteEmptyProps,
  AutocompleteGroupedProps,
  AutocompleteGroupLabelProps,
  AutocompleteGroupProps,
  AutocompleteInputProps,
  AutocompleteItemProps,
  AutocompleteListProps,
  AutocompleteProps,
  AutocompleteSeparatorProps,
  AutocompleteStatusProps,
  AutocompleteTriggerProps,
  AutocompleteValueProps,
} from "./autocomplete.types";
import {
  autocompleteActionsVariants,
  autocompleteContentVariants,
  autocompleteEmptyVariants,
  autocompleteGroupLabelVariants,
  autocompleteIconButtonVariants,
  autocompleteInputGroupVariants,
  autocompleteInputVariants,
  autocompleteItemVariants,
  autocompleteListVariants,
  autocompleteSeparatorVariants,
  autocompleteStatusVariants,
} from "./autocomplete.variants";

const ACTION_COUNT = ["none", "one", "two"] as const;

/**
 * A free-text input with suggestions; the value is the typed text, items only
 * help fill it. Built on Base UI Autocomplete. Use `Combobox` when the value
 * must be one of the items. Label the input with `<label htmlFor>` or `aria-label`.
 *
 * @example
 * <Autocomplete items={tags}>
 *   <AutocompleteInput aria-label="Search tags" placeholder="e.g. feature" />
 *   <AutocompleteContent>
 *     <AutocompleteEmpty>No tags found.</AutocompleteEmpty>
 *     <AutocompleteList>
 *       {(tag: Tag) => (
 *         <AutocompleteItem key={tag.id} value={tag}>{tag.value}</AutocompleteItem>
 *       )}
 *     </AutocompleteList>
 *   </AutocompleteContent>
 * </Autocomplete>
 */
export function Autocomplete<
  Items extends readonly { items: readonly unknown[] }[],
>(props: AutocompleteGroupedProps<Items>): JSX.Element;
export function Autocomplete<ItemValue>(
  props: AutocompleteProps<ItemValue>,
): JSX.Element;
export function Autocomplete(props: AutocompleteProps<unknown>) {
  return <BaseAutocomplete.Root {...props} />;
}

/** The text input, with optional trigger and clear buttons. Props go to the `<input>`. */
export function AutocompleteInput({
  size,
  showTrigger = false,
  showClear = false,
  triggerLabel = "Show suggestions",
  clearLabel = "Clear",
  className,
  ...props
}: AutocompleteInputProps) {
  const actions = ACTION_COUNT[Number(showTrigger) + Number(showClear)];

  return (
    <BaseAutocomplete.InputGroup
      data-slot="autocomplete-input-group"
      className={autocompleteInputGroupVariants()}
    >
      <BaseAutocomplete.Input
        data-slot="autocomplete-input"
        className={composeClassName(
          autocompleteInputVariants({ size, actions }),
          className,
        )}
        {...props}
      />
      {actions !== "none" ? (
        <div className={autocompleteActionsVariants()}>
          {showClear ? <AutocompleteClear aria-label={clearLabel} /> : null}
          {showTrigger ? (
            <AutocompleteTrigger aria-label={triggerLabel} />
          ) : null}
        </div>
      ) : null}
    </BaseAutocomplete.InputGroup>
  );
}

/** Icon button that opens the list. Needs an `aria-label` when used on its own. */
export function AutocompleteTrigger({
  className,
  children,
  ...props
}: AutocompleteTriggerProps) {
  return (
    <BaseAutocomplete.Trigger
      data-slot="autocomplete-trigger"
      className={composeClassName(autocompleteIconButtonVariants(), className)}
      {...props}
    >
      {children ?? <ChevronsUpDownIcon />}
    </BaseAutocomplete.Trigger>
  );
}

/** Icon button that clears the text; only rendered while there is some. Needs an `aria-label`. */
export function AutocompleteClear({
  className,
  children,
  ...props
}: AutocompleteClearProps) {
  return (
    <BaseAutocomplete.Clear
      data-slot="autocomplete-clear"
      className={composeClassName(autocompleteIconButtonVariants(), className)}
      {...props}
    >
      {children ?? <CloseIcon />}
    </BaseAutocomplete.Clear>
  );
}

/** Renders the current input text; pass a function child to format it. */
export function AutocompleteValue(props: AutocompleteValueProps) {
  return <BaseAutocomplete.Value {...props} />;
}

/** Portal + positioner + popup, as wide as the input. Put `AutocompleteEmpty` and `AutocompleteList` inside. */
export function AutocompleteContent({
  side,
  align,
  sideOffset = 4,
  alignOffset,
  collisionPadding,
  className,
  ...props
}: AutocompleteContentProps) {
  return (
    <BaseAutocomplete.Portal>
      <BaseAutocomplete.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        collisionPadding={collisionPadding}
        className={popupPositioner}
      >
        <BaseAutocomplete.Popup
          data-slot="autocomplete-content"
          className={composeClassName(autocompleteContentVariants(), className)}
          {...props}
        />
      </BaseAutocomplete.Positioner>
    </BaseAutocomplete.Portal>
  );
}

/** Scrollable list of suggestions. Pass a function child to render each filtered item. */
export function AutocompleteList({ className, ...props }: AutocompleteListProps) {
  return (
    <BaseAutocomplete.List
      data-slot="autocomplete-list"
      className={composeClassName(autocompleteListVariants(), className)}
      {...props}
    />
  );
}

/** One suggestion. */
export function AutocompleteItem({ className, ...props }: AutocompleteItemProps) {
  return (
    <BaseAutocomplete.Item
      data-slot="autocomplete-item"
      className={composeClassName(autocompleteItemVariants(), className)}
      {...props}
    />
  );
}

/** Message shown when nothing matches; announced to screen readers. */
export function AutocompleteEmpty({
  className,
  ...props
}: AutocompleteEmptyProps) {
  return (
    <BaseAutocomplete.Empty
      data-slot="autocomplete-empty"
      className={composeClassName(autocompleteEmptyVariants(), className)}
      {...props}
    />
  );
}

/** Polite live region for loading/result-count messages. Keep it mounted; change its children. */
export function AutocompleteStatus({
  className,
  ...props
}: AutocompleteStatusProps) {
  return (
    <BaseAutocomplete.Status
      data-slot="autocomplete-status"
      className={composeClassName(autocompleteStatusVariants(), className)}
      {...props}
    />
  );
}

/** Groups related suggestions under an `AutocompleteGroupLabel`. Pass `items` to filter per group. */
export function AutocompleteGroup(props: AutocompleteGroupProps) {
  return <BaseAutocomplete.Group data-slot="autocomplete-group" {...props} />;
}

/** Heading of an `AutocompleteGroup`. */
export function AutocompleteGroupLabel({
  className,
  ...props
}: AutocompleteGroupLabelProps) {
  return (
    <BaseAutocomplete.GroupLabel
      data-slot="autocomplete-group-label"
      className={composeClassName(autocompleteGroupLabelVariants(), className)}
      {...props}
    />
  );
}

/** Renders the filtered items of the surrounding `AutocompleteGroup` with a function child. */
export function AutocompleteCollection(props: AutocompleteCollectionProps) {
  return <BaseAutocomplete.Collection {...props} />;
}

/** Divider between suggestions or groups. */
export function AutocompleteSeparator({
  className,
  ...props
}: AutocompleteSeparatorProps) {
  return (
    <BaseAutocomplete.Separator
      data-slot="autocomplete-separator"
      className={composeClassName(autocompleteSeparatorVariants(), className)}
      {...props}
    />
  );
}
