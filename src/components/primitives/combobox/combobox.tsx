import { Combobox as BaseCombobox } from "@base-ui/react/combobox";

import { CheckIcon, ChevronsUpDownIcon, CloseIcon } from "@/icons";
import { popupPositioner } from "@/lib/recipes";
import { composeClassName } from "@/lib/utils";

import type {
  ComboboxChipProps,
  ComboboxChipsInputProps,
  ComboboxChipsProps,
  ComboboxClearProps,
  ComboboxCollectionProps,
  ComboboxContentProps,
  ComboboxEmptyProps,
  ComboboxGroupLabelProps,
  ComboboxGroupProps,
  ComboboxInputProps,
  ComboboxItemProps,
  ComboboxLabelProps,
  ComboboxListProps,
  ComboboxProps,
  ComboboxSeparatorProps,
  ComboboxStatusProps,
  ComboboxTriggerProps,
  ComboboxValueProps,
} from "./combobox.types";
import {
  comboboxActionsVariants,
  comboboxChipRemoveVariants,
  comboboxChipsInputVariants,
  comboboxChipsVariants,
  comboboxChipVariants,
  comboboxContentVariants,
  comboboxEmptyVariants,
  comboboxGroupLabelVariants,
  comboboxIconButtonVariants,
  comboboxInputGroupVariants,
  comboboxInputVariants,
  comboboxItemIndicatorVariants,
  comboboxItemVariants,
  comboboxLabelVariants,
  comboboxListVariants,
  comboboxSeparatorVariants,
  comboboxStatusVariants,
} from "./combobox.variants";

const ACTION_COUNT = ["none", "one", "two"] as const;

/**
 * A filterable select: type to narrow a predefined list, then pick one item
 * (or several with `multiple`). Built on Base UI Combobox.
 * Label the input with a `<label htmlFor>` or an `aria-label`.
 *
 * @example
 * <Combobox items={fruits}>
 *   <ComboboxInput aria-label="Fruit" placeholder="e.g. Apple" showClear />
 *   <ComboboxContent>
 *     <ComboboxEmpty>No fruits found.</ComboboxEmpty>
 *     <ComboboxList>
 *       {(fruit: Fruit) => (
 *         <ComboboxItem key={fruit.value} value={fruit}>{fruit.label}</ComboboxItem>
 *       )}
 *     </ComboboxList>
 *   </ComboboxContent>
 * </Combobox>
 */
export function Combobox<
  Value,
  Multiple extends boolean | undefined = false,
  Item = Value,
>(props: ComboboxProps<Value, Multiple, Item>) {
  return <BaseCombobox.Root {...props} />;
}

/** Labels the trigger in the "input inside popup" pattern. Label an input with `<label htmlFor>` instead. */
export function ComboboxLabel({ className, ...props }: ComboboxLabelProps) {
  return (
    <BaseCombobox.Label
      data-slot="combobox-label"
      className={composeClassName(comboboxLabelVariants(), className)}
      {...props}
    />
  );
}

/** The text input, with optional trigger and clear buttons. Props go to the `<input>`. */
export function ComboboxInput({
  size,
  showTrigger = true,
  showClear = false,
  triggerLabel = "Show options",
  clearLabel = "Clear selection",
  className,
  ...props
}: ComboboxInputProps) {
  const actions = ACTION_COUNT[Number(showTrigger) + Number(showClear)];

  return (
    <BaseCombobox.InputGroup
      data-slot="combobox-input-group"
      className={comboboxInputGroupVariants()}
    >
      <BaseCombobox.Input
        data-slot="combobox-input"
        className={composeClassName(
          comboboxInputVariants({ size, actions }),
          className,
        )}
        {...props}
      />
      {actions !== "none" ? (
        <div className={comboboxActionsVariants()}>
          {showClear ? <ComboboxClear aria-label={clearLabel} /> : null}
          {showTrigger ? <ComboboxTrigger aria-label={triggerLabel} /> : null}
        </div>
      ) : null}
    </BaseCombobox.InputGroup>
  );
}

/** Icon button that opens the list. Needs an `aria-label` when used on its own. */
export function ComboboxTrigger({
  className,
  children,
  ...props
}: ComboboxTriggerProps) {
  return (
    <BaseCombobox.Trigger
      data-slot="combobox-trigger"
      className={composeClassName(comboboxIconButtonVariants(), className)}
      {...props}
    >
      {children ?? <ChevronsUpDownIcon />}
    </BaseCombobox.Trigger>
  );
}

/** Icon button that clears the value; only rendered while there is one. Needs an `aria-label`. */
export function ComboboxClear({
  className,
  children,
  ...props
}: ComboboxClearProps) {
  return (
    <BaseCombobox.Clear
      data-slot="combobox-clear"
      className={composeClassName(comboboxIconButtonVariants(), className)}
      {...props}
    >
      {children ?? <CloseIcon />}
    </BaseCombobox.Clear>
  );
}

/** Renders the selected value; pass a function child to map it (e.g. to chips). */
export function ComboboxValue(props: ComboboxValueProps) {
  return <BaseCombobox.Value {...props} />;
}

/**
 * Multiple selection: a control box holding `ComboboxChip`s and a `ComboboxChipsInput`.
 *
 * @example
 * <ComboboxChips>
 *   <ComboboxValue>
 *     {(langs: Lang[]) => langs.map((l) => (
 *       <ComboboxChip key={l.id} removeLabel={`Remove ${l.label}`}>{l.label}</ComboboxChip>
 *     ))}
 *   </ComboboxValue>
 *   <ComboboxChipsInput aria-label="Languages" />
 * </ComboboxChips>
 */
export function ComboboxChips({
  size,
  className,
  children,
  ...props
}: ComboboxChipsProps) {
  return (
    <BaseCombobox.InputGroup
      data-slot="combobox-chips"
      className={composeClassName(comboboxChipsVariants({ size }), className)}
      {...props}
    >
      <BaseCombobox.Chips className="flex flex-1 flex-wrap items-center gap-1">
        {children}
      </BaseCombobox.Chips>
    </BaseCombobox.InputGroup>
  );
}

/** One selected value inside `ComboboxChips`, with a remove button. */
export function ComboboxChip({
  removeLabel = "Remove",
  className,
  children,
  ...props
}: ComboboxChipProps) {
  return (
    <BaseCombobox.Chip
      data-slot="combobox-chip"
      className={composeClassName(comboboxChipVariants(), className)}
      {...props}
    >
      {children}
      <BaseCombobox.ChipRemove
        data-slot="combobox-chip-remove"
        aria-label={removeLabel}
        className={comboboxChipRemoveVariants()}
      >
        <CloseIcon className="size-3" />
      </BaseCombobox.ChipRemove>
    </BaseCombobox.Chip>
  );
}

/** Borderless input that sits after the chips inside `ComboboxChips`. */
export function ComboboxChipsInput({
  className,
  ...props
}: ComboboxChipsInputProps) {
  return (
    <BaseCombobox.Input
      data-slot="combobox-chips-input"
      className={composeClassName(comboboxChipsInputVariants(), className)}
      {...props}
    />
  );
}

/** Portal + positioner + popup, as wide as the input. Put `ComboboxEmpty` and `ComboboxList` inside. */
export function ComboboxContent({
  side,
  align,
  sideOffset = 4,
  alignOffset,
  collisionPadding,
  className,
  ...props
}: ComboboxContentProps) {
  return (
    <BaseCombobox.Portal>
      <BaseCombobox.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        collisionPadding={collisionPadding}
        className={popupPositioner}
      >
        <BaseCombobox.Popup
          data-slot="combobox-content"
          className={composeClassName(comboboxContentVariants(), className)}
          {...props}
        />
      </BaseCombobox.Positioner>
    </BaseCombobox.Portal>
  );
}

/** Scrollable list of items. Pass a function child to render each filtered item. */
export function ComboboxList({ className, ...props }: ComboboxListProps) {
  return (
    <BaseCombobox.List
      data-slot="combobox-list"
      className={composeClassName(comboboxListVariants(), className)}
      {...props}
    />
  );
}

/** One option. Shows a check mark when selected. */
export function ComboboxItem({
  className,
  children,
  ...props
}: ComboboxItemProps) {
  return (
    <BaseCombobox.Item
      data-slot="combobox-item"
      className={composeClassName(comboboxItemVariants(), className)}
      {...props}
    >
      {children}
      <BaseCombobox.ItemIndicator
        data-slot="combobox-item-indicator"
        className={comboboxItemIndicatorVariants()}
      >
        <CheckIcon />
      </BaseCombobox.ItemIndicator>
    </BaseCombobox.Item>
  );
}

/** Message shown when no item matches; announced to screen readers. */
export function ComboboxEmpty({ className, ...props }: ComboboxEmptyProps) {
  return (
    <BaseCombobox.Empty
      data-slot="combobox-empty"
      className={composeClassName(comboboxEmptyVariants(), className)}
      {...props}
    />
  );
}

/** Polite live region for loading/result-count messages. Keep it mounted; change its children. */
export function ComboboxStatus({ className, ...props }: ComboboxStatusProps) {
  return (
    <BaseCombobox.Status
      data-slot="combobox-status"
      className={composeClassName(comboboxStatusVariants(), className)}
      {...props}
    />
  );
}

/** Groups related items under a `ComboboxGroupLabel`. Pass `items` to filter per group. */
export function ComboboxGroup(props: ComboboxGroupProps) {
  return <BaseCombobox.Group data-slot="combobox-group" {...props} />;
}

/** Heading of a `ComboboxGroup`. */
export function ComboboxGroupLabel({
  className,
  ...props
}: ComboboxGroupLabelProps) {
  return (
    <BaseCombobox.GroupLabel
      data-slot="combobox-group-label"
      className={composeClassName(comboboxGroupLabelVariants(), className)}
      {...props}
    />
  );
}

/** Renders the filtered items of the surrounding `ComboboxGroup` with a function child. */
export function ComboboxCollection(props: ComboboxCollectionProps) {
  return <BaseCombobox.Collection {...props} />;
}

/** Divider between items or groups. */
export function ComboboxSeparator({
  className,
  ...props
}: ComboboxSeparatorProps) {
  return (
    <BaseCombobox.Separator
      data-slot="combobox-separator"
      className={composeClassName(comboboxSeparatorVariants(), className)}
      {...props}
    />
  );
}
