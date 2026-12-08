import { Select as BaseSelect } from "@base-ui/react/select";

import {
  CheckIcon,
  ChevronDownIcon,
  ChevronsUpDownIcon,
  ChevronUpIcon,
} from "@/icons";
import { popupPositioner } from "@/lib/recipes";
import { composeClassName } from "@/lib/utils";

import type {
  SelectContentProps,
  SelectGroupLabelProps,
  SelectGroupProps,
  SelectItemProps,
  SelectLabelProps,
  SelectProps,
  SelectSeparatorProps,
  SelectTriggerProps,
  SelectValueProps,
} from "./select.types";
import {
  selectContentVariants,
  selectGroupLabelVariants,
  selectIconVariants,
  selectItemIndicatorVariants,
  selectItemVariants,
  selectLabelVariants,
  selectListVariants,
  selectScrollArrowVariants,
  selectSeparatorVariants,
  selectTriggerVariants,
  selectValueVariants,
} from "./select.variants";

/**
 * Picks one (or, with `multiple`, several) values from a short list.
 * Built on Base UI Select. For long lists that need filtering use `Combobox`.
 * Give it a `SelectLabel`, or an `aria-label` on `SelectTrigger`.
 *
 * @example
 * <Select items={fruits} defaultValue="apple">
 *   <SelectLabel>Fruit</SelectLabel>
 *   <SelectTrigger>
 *     <SelectValue placeholder="Pick a fruit" />
 *   </SelectTrigger>
 *   <SelectContent>
 *     {fruits.map((fruit) => (
 *       <SelectItem key={fruit.value} value={fruit.value}>{fruit.label}</SelectItem>
 *     ))}
 *   </SelectContent>
 * </Select>
 */
export function Select<Value, Multiple extends boolean | undefined = false>(
  props: SelectProps<Value, Multiple>,
) {
  return <BaseSelect.Root {...props} />;
}

/** Visible label; clicking it focuses the trigger. */
export function SelectLabel({ className, ...props }: SelectLabelProps) {
  return (
    <BaseSelect.Label
      data-slot="select-label"
      className={composeClassName(selectLabelVariants(), className)}
      {...props}
    />
  );
}

/** The button that opens the list. Put a `SelectValue` inside; the chevron is added for you. */
export function SelectTrigger({
  size,
  className,
  children,
  ...props
}: SelectTriggerProps) {
  return (
    <BaseSelect.Trigger
      data-slot="select-trigger"
      className={composeClassName(selectTriggerVariants({ size }), className)}
      {...props}
    >
      {children}
      <BaseSelect.Icon
        data-slot="select-icon"
        className={selectIconVariants()}
      >
        <ChevronsUpDownIcon />
      </BaseSelect.Icon>
    </BaseSelect.Trigger>
  );
}

/** Text of the selected item, or `placeholder` when nothing is selected. */
export function SelectValue({ className, ...props }: SelectValueProps) {
  return (
    <BaseSelect.Value
      data-slot="select-value"
      className={composeClassName(selectValueVariants(), className)}
      {...props}
    />
  );
}

/** Portal + positioner + popup + scrollable list, with scroll arrows for long lists. */
export function SelectContent({
  side,
  align,
  sideOffset = 4,
  alignOffset,
  alignItemWithTrigger,
  collisionPadding,
  className,
  children,
  ...props
}: SelectContentProps) {
  return (
    <BaseSelect.Portal>
      <BaseSelect.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        alignItemWithTrigger={alignItemWithTrigger}
        collisionPadding={collisionPadding}
        className={popupPositioner}
      >
        <BaseSelect.Popup
          data-slot="select-content"
          className={composeClassName(selectContentVariants(), className)}
          {...props}
        >
          <BaseSelect.ScrollUpArrow
            data-slot="select-scroll-up-arrow"
            className={selectScrollArrowVariants({ direction: "up" })}
          >
            <ChevronUpIcon />
          </BaseSelect.ScrollUpArrow>
          <BaseSelect.List
            data-slot="select-list"
            className={selectListVariants()}
          >
            {children}
          </BaseSelect.List>
          <BaseSelect.ScrollDownArrow
            data-slot="select-scroll-down-arrow"
            className={selectScrollArrowVariants({ direction: "down" })}
          >
            <ChevronDownIcon />
          </BaseSelect.ScrollDownArrow>
        </BaseSelect.Popup>
      </BaseSelect.Positioner>
    </BaseSelect.Portal>
  );
}

/** One option. Shows a check mark when selected. */
export function SelectItem({ className, children, ...props }: SelectItemProps) {
  return (
    <BaseSelect.Item
      data-slot="select-item"
      className={composeClassName(selectItemVariants(), className)}
      {...props}
    >
      <BaseSelect.ItemText data-slot="select-item-text">
        {children}
      </BaseSelect.ItemText>
      <BaseSelect.ItemIndicator
        data-slot="select-item-indicator"
        className={selectItemIndicatorVariants()}
      >
        <CheckIcon />
      </BaseSelect.ItemIndicator>
    </BaseSelect.Item>
  );
}

/** Groups related items under a `SelectGroupLabel`. */
export function SelectGroup(props: SelectGroupProps) {
  return <BaseSelect.Group data-slot="select-group" {...props} />;
}

/** Heading of a `SelectGroup`, linked to it for assistive tech. */
export function SelectGroupLabel({
  className,
  ...props
}: SelectGroupLabelProps) {
  return (
    <BaseSelect.GroupLabel
      data-slot="select-group-label"
      className={composeClassName(selectGroupLabelVariants(), className)}
      {...props}
    />
  );
}

/** Divider between items or groups. */
export function SelectSeparator({ className, ...props }: SelectSeparatorProps) {
  return (
    <BaseSelect.Separator
      data-slot="select-separator"
      className={composeClassName(selectSeparatorVariants(), className)}
      {...props}
    />
  );
}
