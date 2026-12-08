import { cn } from "./cn";

type VariantConfig = Record<string, Record<string, string>>;

type VariantSelection<V extends VariantConfig> = {
  [K in keyof V]?: Extract<keyof V[K], string> | null;
};

interface CreateVariantsOptions<V extends VariantConfig> {
  /** Classes applied to every variant. */
  base?: string;
  /** Each key is a prop name; each value maps an option to classes. */
  variants: V;
  /** Option used when a prop is omitted. */
  defaultVariants?: VariantSelection<V>;
  /** Extra classes when several options match at once. */
  compoundVariants?: Array<VariantSelection<V> & { className: string }>;
}

/**
 * Dependency-free, type-safe variant builder (same idea as
 * `class-variance-authority`). Returns a function that turns variant props
 * into a class string.
 *
 * @example
 * const badgeVariants = createVariants({
 *   base: "inline-flex",
 *   variants: { tone: { neutral: "bg-muted", danger: "bg-danger" } },
 *   defaultVariants: { tone: "neutral" },
 * });
 * badgeVariants({ tone: "danger", className: "ml-2" });
 */
export function createVariants<V extends VariantConfig>(
  options: CreateVariantsOptions<V>,
) {
  const { base, variants, compoundVariants = [] } = options;
  const defaultVariants: VariantSelection<V> = options.defaultVariants ?? {};

  return (selection: VariantSelection<V> & { className?: string } = {}) => {
    const resolved: Record<string, string | null | undefined> = {};
    const classes: Array<string | undefined> = [base];

    for (const key of Object.keys(variants) as Array<keyof V & string>) {
      const value = selection[key] ?? defaultVariants[key];
      resolved[key] = value;
      if (value != null) classes.push(variants[key][value]);
    }

    for (const { className, ...conditions } of compoundVariants) {
      const matches = Object.entries(conditions).every(
        ([key, value]) => resolved[key] === value,
      );
      if (matches) classes.push(className);
    }

    classes.push(selection.className);
    return cn(...classes);
  };
}

/** Extracts the variant props of a `createVariants` result. */
export type VariantProps<T extends (...args: never[]) => string> = Omit<
  NonNullable<Parameters<T>[0]>,
  "className"
>;
