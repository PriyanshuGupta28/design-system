# Composing Vane components

Patterns that hold across the library. For one component's parts and props, read
its docs (`get_component`).

## Triggers

A trigger becomes another element through `render`. The label stays on the trigger:

```tsx
<Dialog>
  <DialogTrigger render={<Button variant="outline" />}>Edit name</DialogTrigger>
  <DialogContent>
    <DialogTitle>Edit name</DialogTitle>
    <DialogDescription>Shown on your profile.</DialogDescription>
    <div className="flex justify-end gap-2">
      <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
      <Button type="submit">Save</Button>
    </div>
  </DialogContent>
</Dialog>
```

`DialogContent`, `MenuContent`, `SelectContent` and the rest include their portal,
backdrop and positioning. Do not add those parts yourself.

## Links

```tsx
<ButtonLink render={<Link href="/pricing" />} size="lg">See pricing</ButtonLink>
```

## Forms

`Field` connects the label, description and error to the control. `name` goes on
`Field`: `onFormSubmit` receives the values under it, once they are valid, and
`Form`'s `errors` prop matches server errors to it.

```tsx
<Form onFormSubmit={(values) => save(values)}>
  <Field name="email">
    <FieldLabel>Email</FieldLabel>
    <Input type="email" required />
    <FieldDescription>We only use it for receipts.</FieldDescription>
    <FieldError match="valueMissing">Enter your email.</FieldError>
    <FieldError match="typeMismatch">Enter a full email address.</FieldError>
  </Field>
  <Button type="submit">Save</Button>
</Form>
```

`Form` and `Field` set their own spacing, so add no gaps between label, control and
message. Use `Card` around a form that stands alone.

## Server and client components

Components work from a Server Component as long as you pass no functions. Put
handlers, state and hooks (`onClick`, `onValueChange`, `useToastManager`) in a small
`"use client"` file and keep the page on the server.

## Icons

Vane's icons are in `@/icons` (`CheckIcon`, `CloseIcon`, `PlusIcon`…). On a button,
pass them as `leadingIcon` or `trailingIcon`; use `size="icon"` with an `aria-label`
for an icon alone. For an icon Vane lacks, `lucide-react` is styled to match.

## Working from a blueprint

A blueprint is a finished example to adapt, not a component to import as is.

1. Install it, then move the code out of `src/blueprints/demos` to where it belongs
   and rename the component.
2. Replace the sample copy and data with the project's own.
3. Fix its colours. `-01` to `-03` in each category use Vane's tokens. Later ones may
   use `accent`, `destructive`, `popover` or `card`, which do not exist in an installed
   project (`get_blueprint` lists them): replace those. Their Tailwind shades work, but
   only follow the theme once replaced by a token.

   | In the blueprint | Use instead |
   |---|---|
   | `accent`, `accent-foreground` | `muted`, `foreground` |
   | `destructive` | `danger` |
   | `popover`, `popover-foreground` | `background`, `foreground` |
   | `card`, `card-foreground` | `surface`, `surface-foreground` |
   | `emerald-*`, `green-*` | `success` |
   | `red-*`, `rose-*` | `danger` |
   | `amber-*`, `yellow-*` | `warning` |
   | `white`, `black` | `background`, `foreground` |
   | `slate-*`, `gray-*`, `zinc-*`, `neutral-*` | `muted`, `border`, `muted-foreground` |
   | any other colour (`blue-*`, `sky-*`…) | a neutral role, or a new role ([theming.md](theming.md)) |

4. Those later ones import from `@/blueprints/ui/*`, which accept Radix-style props
   (`asChild`) on top of Vane's components. In new code, import from `@/components`
   and use `render`.
